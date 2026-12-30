import { useLayoutEffect, type RefObject } from 'react';
import { createNativeTablePinningAdapter } from './table-native-pinning.ts';
import { createVirtualizedTablePinningAdapter } from './table-virtualized-pinning.ts';
import {
  GRID_BOUNDARY,
  type TablePinningOptions,
  setStyleVariable,
  type TablePinningAdapter
} from './table-pinning.ts';

interface TableStickyLayoutOptions extends TablePinningOptions {
  /** The native table or virtualized grid element. */
  tableRef: RefObject<HTMLTableElement | HTMLDivElement | null>;

  /** The element that owns the table renderer's scroll position. */
  scrollOwnerRef: RefObject<HTMLElement | null>;

  /** Whether the scroll owner is bounded and owns vertical scrolling. */
  bounded: boolean;

  /** Whether the current table uses React Aria's virtualized renderer. */
  virtualized: boolean;
}

/** Finds the nearest ancestor that owns vertical scrolling, excluding the document viewport. */
function enclosingVerticalScrollport(port: HTMLElement) {
  const { body, documentElement } = port.ownerDocument;
  for (
    let ancestor = port.parentElement;
    ancestor && ancestor !== body && ancestor !== documentElement;
    ancestor = ancestor.parentElement
  ) {
    if (/^(auto|scroll|hidden|overlay)$/.test(getComputedStyle(ancestor).overflowY)) return ancestor;
  }
  return null;
}

/** Watches the surrounding page flow when the browser cannot report layout shifts. */
function observePageFlowReflow(port: HTMLElement, onReflow: () => void) {
  const { body } = port.ownerDocument;
  const layoutAttributes = ['class', 'style', 'hidden'];
  const resize = new ResizeObserver(onReflow);
  const mutation = new MutationObserver(function onFlowMutation(records) {
    if (records.some(({ type }) => type === 'childList')) observeFlow();
    onReflow();
  });

  function observeFlow() {
    resize.disconnect();
    mutation.disconnect();
    for (let child: Element = port; child !== body && child.parentElement; child = child.parentElement) {
      const parent = child.parentElement;
      mutation.observe(parent, { childList: true, attributeFilter: layoutAttributes });
      if (parent !== body) resize.observe(parent, { box: 'border-box' });

      // Earlier siblings can push the scrollport down even when its own size stays fixed.
      for (let sibling = child.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
        resize.observe(sibling, { box: 'border-box' });
        mutation.observe(sibling, { attributeFilter: layoutAttributes });
      }
    }
  }

  observeFlow();
  return function stopObservingFlow() {
    resize.disconnect();
    mutation.disconnect();
  };
}

/** Measures sticky geometry and keeps renderer markers synchronized with the DOM. */
export function useTableStickyLayout({
  tableRef,
  scrollOwnerRef,
  stickyHeader,
  pinnedColumns,
  pinnedRows,
  bounded,
  virtualized
}: TableStickyLayoutOptions) {
  useLayoutEffect(
    function measureStickyLayout() {
      const element = tableRef.current;
      const scrollport = scrollOwnerRef.current;
      if (!element || !scrollport || (!stickyHeader && pinnedRows === 0 && pinnedColumns === 0)) return;

      const grid = element;
      const port = scrollport;
      const adapter: TablePinningAdapter = virtualized
        ? createVirtualizedTablePinningAdapter(grid, { stickyHeader, pinnedColumns, pinnedRows })
        : createNativeTablePinningAdapter(grid as HTMLTableElement, { stickyHeader, pinnedColumns, pinnedRows });
      const view = port.ownerDocument.defaultView;
      const nativeScrollShadows = CSS.supports('container-type', 'scroll-state');
      const tracksOuterScroll = !bounded && (stickyHeader || pinnedRows > 0);
      const nativePagePins = tracksOuterScroll && CSS.supports('named-feature(single-axis-scroll-container)');

      let outerScrollport: HTMLElement | null = null;
      let pinnedHeight = 0;
      let pinnedStart = 0;
      let outerOffset = 0;
      let pinnedLayers: HTMLElement[] = [];
      let releaseOffsets = new Map<HTMLElement, number>();
      let observedLayout = new Set<Element>();
      let frame = 0;
      let needsMeasurement = false;

      function clearReleaseOffsets() {
        for (const layer of releaseOffsets.keys()) layer.style.removeProperty('--_table-pin-release');
        releaseOffsets.clear();
      }

      function releasePinnedGroup(bottom: number, viewportTop: number) {
        if (pinnedLayers.length < 2 || bottom >= viewportTop + pinnedHeight || bottom <= viewportTop) {
          if (releaseOffsets.size > 0) clearReleaseOffsets();
          return;
        }

        // Pack the sticky layers upward from the table edge so the group leaves together.
        const offsets = new Map<HTMLElement, number>();
        for (let index = pinnedLayers.length - 1; index >= 0; index--) {
          const layer = pinnedLayers[index];
          const bounds = layer.getBoundingClientRect();
          bottom -= bounds.height;
          const naturalTop = bounds.top - (releaseOffsets.get(layer) ?? 0);
          offsets.set(layer, bottom - naturalTop);
        }
        for (const layer of releaseOffsets.keys()) {
          if (!offsets.has(layer)) layer.style.removeProperty('--_table-pin-release');
        }
        for (const [layer, offset] of offsets) setStyleVariable(layer, '--_table-pin-release', `0 ${offset}px`);
        releaseOffsets = offsets;
      }

      function updateScrollState() {
        if (!nativeScrollShadows && pinnedColumns > 0) {
          const { scrollLeft } = port;
          // Direction can change on an ancestor without triggering layout measurement.
          const rtl = Math.abs(scrollLeft) > 0.5 && getComputedStyle(port).direction === 'rtl';
          grid.toggleAttribute('data-scrolled-inline', (rtl ? -scrollLeft : scrollLeft) > 0.5);
        }

        let blockScroll = nativeScrollShadows ? 0 : port.scrollTop;
        if (tracksOuterScroll) {
          let offset = 0;
          const viewportTop = outerScrollport
            ? Math.max(0, outerScrollport.getBoundingClientRect().top + outerScrollport.clientTop)
            : 0;
          const portTop = port.getBoundingClientRect().top;
          if (nativePagePins) releasePinnedGroup(portTop + port.clientTop + port.clientHeight, viewportTop);
          if (pinnedHeight > 0) {
            const distance = viewportTop - portTop - pinnedStart;
            offset = Math.max(0, Math.min(distance, port.clientHeight - pinnedStart - pinnedHeight));
          }
          outerOffset = offset;
          if (!nativePagePins) {
            setStyleVariable(grid, '--_table-outer-pin-offset', offset > 0 ? `0 ${offset}px` : 'none');
          }
          blockScroll = Math.max(blockScroll, offset);
        }
        if (!nativeScrollShadows || tracksOuterScroll) grid.toggleAttribute('data-scrolled-down', blockScroll > 0.5);
      }

      function observeLayout(elements: Element[]) {
        const layoutElements = new Set<Element>([port, grid, ...elements]);
        for (const element of observedLayout) {
          if (!layoutElements.has(element)) resize.unobserve(element);
        }
        for (const element of layoutElements) {
          if (!observedLayout.has(element)) resize.observe(element, { box: 'border-box' });
        }
        observedLayout = layoutElements;
      }

      function measureLayout() {
        if (tracksOuterScroll) outerScrollport = enclosingVerticalScrollport(port);

        const measurement = adapter.measure();
        pinnedHeight = measurement.pinnedHeight;
        pinnedLayers = measurement.layers;
        if (tracksOuterScroll && !nativePagePins) {
          const firstPinnedItem = pinnedLayers[0];
          pinnedStart =
            !stickyHeader && firstPinnedItem
              ? firstPinnedItem.getBoundingClientRect().top -
                port.getBoundingClientRect().top -
                outerOffset +
                port.scrollTop
              : 0;
        }

        observeLayout(measurement.observedElements);
        setStyleVariable(port, '--_table-scroll-padding-block-start', `${pinnedHeight}px`);
      }

      function scheduleUpdate(measurement = false) {
        needsMeasurement ||= measurement;
        if (frame > 0) return;
        frame = requestAnimationFrame(function updateFrame() {
          frame = 0;
          if (needsMeasurement) {
            needsMeasurement = false;
            measureLayout();
          }
          updateScrollState();
        });
      }

      function onScroll() {
        scheduleUpdate();
      }

      function onOuterScroll(event: Event) {
        const target = event.target;
        if (target instanceof Node && target !== port && target.contains(port)) scheduleUpdate();
      }

      const resize = new ResizeObserver(function onResize() {
        scheduleUpdate(true);
      });
      const mutation = new MutationObserver(function onGridMutation(records) {
        if (records.some(({ target }) => target instanceof Element && target.closest(GRID_BOUNDARY) === grid)) {
          scheduleUpdate(true);
        }
      });
      // A retained cell can change pinning without resizing an observed element.
      const attributeFilter = pinnedRows > 0 ? ['data-detail'] : [];
      if (!virtualized && pinnedColumns > 0) attributeFilter.push('colspan', 'aria-colindex');
      mutation.observe(grid, {
        childList: true,
        subtree: true,
        ...(attributeFilter.length > 0 && { attributeFilter })
      });
      // A layout shift can move the table without scrolling or resizing it. CSS handles this for native pins.
      const layoutShift =
        tracksOuterScroll &&
        !nativePagePins &&
        typeof PerformanceObserver !== 'undefined' &&
        PerformanceObserver.supportedEntryTypes.includes('layout-shift')
          ? new PerformanceObserver(onScroll)
          : undefined;
      layoutShift?.observe({ type: 'layout-shift' });
      const stopObservingFlow =
        tracksOuterScroll && !nativePagePins && !layoutShift ? observePageFlowReflow(port, onScroll) : undefined;
      if (!nativeScrollShadows) port.addEventListener('scroll', onScroll, { passive: true });
      if (tracksOuterScroll) view?.addEventListener('scroll', onOuterScroll, { capture: true, passive: true });
      measureLayout();
      updateScrollState();

      return function stopMeasuring() {
        cancelAnimationFrame(frame);
        clearReleaseOffsets();
        resize.disconnect();
        mutation.disconnect();
        layoutShift?.disconnect();
        stopObservingFlow?.();
        if (!nativeScrollShadows) port.removeEventListener('scroll', onScroll);
        if (tracksOuterScroll) view?.removeEventListener('scroll', onOuterScroll, true);
        adapter.cleanup();
        port.style.removeProperty('--_table-scroll-padding-block-start');
        grid.style.removeProperty('--_table-outer-pin-offset');
        grid.removeAttribute('data-scrolled-down');
        grid.removeAttribute('data-scrolled-inline');
      };
    },
    [bounded, pinnedColumns, pinnedRows, scrollOwnerRef, stickyHeader, tableRef, virtualized]
  );
}
