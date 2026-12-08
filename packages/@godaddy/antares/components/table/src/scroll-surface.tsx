import { useLayoutEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import styles from './scroll-surface.module.css';

interface SurfaceProps {
  stickyHeader: boolean;
  pinnedColumns: number;
  pinnedRows: number;
  maxBlockSize?: CSSProperties['maxBlockSize'];
  footerRef?: RefObject<HTMLElement | null>;
  scrollbarLabel?: string;
  dir?: string;
  virtualized?: boolean;
  children: ReactNode;
}

function overflowClips(overflow: string) {
  return /^(auto|scroll|hidden|clip)$/.test(overflow);
}

function pinCount(value: number, limit: number) {
  return Math.max(0, Math.min(limit, Math.floor(value) || 0));
}

function measureColumns(table: HTMLTableElement) {
  const columns = new Map<number, HTMLTableCellElement>();
  for (const row of Array.from(table.tHead?.rows ?? [])) {
    let nextIndex = 0;
    for (const cell of Array.from(row.cells)) {
      const index = Number(cell.getAttribute('aria-colindex')) - 1;
      const start = index >= 0 ? index : nextIndex;
      if (cell.colSpan === 1) columns.set(start, cell);
      nextIndex = start + cell.colSpan;
    }
  }

  return Array.from(columns.entries())
    .sort(([a], [b]) => a - b)
    .map(function measureColumn([index, cell]) {
      const width = cell.offsetWidth;
      const minWidth = getComputedStyle(cell).minInlineSize;
      return {
        index,
        width,
        minimum: minWidth.endsWith('px') ? Number.parseFloat(minWidth) : width,
        identifier: cell.hasAttribute('data-table-row-header'),
        data: !cell.querySelector('input[type="checkbox"], [role="checkbox"]')
      };
    });
}

function pinnedColumnOffsets(table: HTMLTableElement, requested: number, visibleWidth: number) {
  const columns = measureColumns(table);
  const pinned = columns.slice(0, pinCount(requested, columns.length));
  const identifier = pinned.find((column) => column.identifier);
  const reserveColumn =
    columns.slice(pinned.length).find((column) => column.data) ??
    columns.findLast((column) => column.data && column !== identifier) ??
    columns.findLast((column) => column !== identifier);
  const reserve = Math.min(visibleWidth, reserveColumn?.minimum ?? visibleWidth);
  const budget = Math.max(0, visibleWidth - reserve);
  let width = pinned.reduce((sum, column) => sum + column.width, 0);
  const offsets = new Map<number, number>();
  if (identifier && identifier.width > budget) return offsets;

  for (let index = pinned.length - 1; index >= 0 && width > budget; index--) {
    const column = pinned[index];
    if (column === identifier) continue;
    width -= column.width;
    pinned.splice(index, 1);
  }

  let offset = 0;
  for (const column of pinned) {
    offsets.set(column.index, offset);
    offset += column.width;
  }
  return offsets;
}

function measurePins(
  table: HTMLTableElement,
  stickyHeader: boolean,
  pinnedColumns: number,
  pinnedRows: number,
  visibleWidth: number
) {
  const offsets =
    pinnedColumns > 0 ? pinnedColumnOffsets(table, pinnedColumns, visibleWidth) : new Map<number, number>();
  const lastPinnedColumn = Array.from(offsets.keys()).at(-1);
  const bodyRows = Array.from(table.tBodies).flatMap((section) => Array.from(section.rows));
  const topRows = [
    ...(stickyHeader ? Array.from(table.tHead?.rows ?? []) : []),
    ...bodyRows
      .filter((row) => !row.cells[0]?.hasAttribute('data-detail'))
      .slice(0, pinCount(pinnedRows, bodyRows.length))
  ];
  const topOffsets = new Map<HTMLTableRowElement, number>();
  const start = topRows[0]?.offsetTop ?? 0;
  const rowMeasurements = topRows.map((row) => ({ row, naturalTop: row.offsetTop, height: row.offsetHeight }));
  let topHeight = 0;
  for (const { row, naturalTop, height } of rowMeasurements) {
    topOffsets.set(row, topHeight);
    row.style.setProperty('--_table-pin-adjustment', `${start + topHeight - naturalTop}px`);
    topHeight += height;
  }

  for (const row of Array.from(table.rows)) {
    const top = topOffsets.get(row);
    let nextIndex = 0;
    for (const cell of Array.from(row.cells)) {
      const index = Number(cell.getAttribute('aria-colindex')) - 1;
      const start = index >= 0 ? index : nextIndex;
      const end = start + cell.colSpan;
      const inline = offsets.get(start);
      const pinStart =
        inline !== undefined &&
        Array.from({ length: cell.colSpan }, (_, offset) => offsets.has(start + offset)).every(Boolean);
      cell.toggleAttribute('data-pin-start', pinStart);
      cell.toggleAttribute('data-pin-edge', pinStart && end - 1 === lastPinnedColumn);
      cell.toggleAttribute('data-pin-top', top !== undefined);
      cell.toggleAttribute('data-pin-bottom', row === topRows.at(-1));
      if (pinStart) cell.style.setProperty('--_table-pin-start', `${inline}px`);
      else cell.style.removeProperty('--_table-pin-start');
      if (top !== undefined) cell.style.setProperty('--_table-pin-top', `${top}px`);
      else cell.style.removeProperty('--_table-pin-top');
      nextIndex = end;
    }
  }
  return { height: topHeight, rows: topRows, start };
}

function positionVirtualPins(grid: HTMLElement) {
  const offsets = new Map<string, number>();
  let offset = 0;
  for (const column of grid.querySelectorAll('[role="columnheader"][aria-colindex]')) {
    const wrapper = column.parentElement;
    if (wrapper?.style.position !== 'sticky') continue;
    offsets.set(column.getAttribute('aria-colindex')!, offset);
    offset += Number.parseFloat(wrapper.style.width) || 0;
  }
  for (const cell of grid.querySelectorAll('[aria-colindex]')) {
    const wrapper = cell.parentElement;
    if (wrapper?.getAttribute('role') !== 'presentation') continue;
    const columnOffset = offsets.get(cell.getAttribute('aria-colindex')!);
    const pinned = wrapper.style.position === 'sticky' && columnOffset !== undefined;
    wrapper.toggleAttribute('data-table-virtual-pin', pinned);
    if (pinned) wrapper.style.setProperty('--_table-virtual-pin', `${columnOffset}px`);
    else wrapper.style.removeProperty('--_table-virtual-pin');
  }
}

/** Keeps the original grid and its scroll position while a horizontal bar is out of view. */
export function ScrollSurface({
  children,
  stickyHeader,
  pinnedColumns,
  pinnedRows,
  maxBlockSize,
  footerRef,
  scrollbarLabel = 'Horizontal table scroll',
  dir,
  virtualized
}: SurfaceProps) {
  const surface = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const afterTrack = useRef<HTMLSpanElement>(null);

  useLayoutEffect(
    function trackVisibility() {
      const shellElement = surface.current;
      const wrapper = viewport.current;
      const barElement = track.current;
      const handleElement = thumb.current;
      const gridElement = wrapper?.querySelector<HTMLElement>(
        virtualized ? '[role="grid"], [role="treegrid"]' : ':scope > table'
      );
      const portElement = virtualized ? gridElement : wrapper;
      if (!shellElement || !portElement || !gridElement || !barElement || !handleElement) return;
      const shell = shellElement;
      const port = portElement;
      const grid = gridElement;
      const bar = barElement;
      const handle = handleElement;
      if (grid.id) bar.setAttribute('aria-controls', grid.id);
      const visualViewport = window.visualViewport;
      const ancestors: HTMLElement[] = [];
      let ancestor = port.parentElement;
      while (ancestor && ancestor !== document.body && ancestor !== document.documentElement) {
        ancestors.push(ancestor);
        ancestor = ancestor.parentElement;
      }

      let clipAncestors: { element: HTMLElement; inline: boolean; block: boolean }[] = [];
      let observedFooter: HTMLElement | null | undefined;
      let virtualHeader: HTMLElement | null | undefined;
      let virtualRows: HTMLElement[] = [];
      let observedLayout = new Set<Element>();
      let nativeRows: HTMLTableRowElement[] = [];
      let frame = 0;
      let needsMeasurement = false;
      let pinnedHeight = 0;
      let pinnedStart = 0;
      let virtualShift = 0;
      let nativeTrack = 0;
      let virtualTrackClearance = 0;
      let max = 0;
      let pendingScroll = 0;
      let nativeSticky = false;
      let rtl = false;
      let dragging: { id: number; x: number; value: number } | undefined;

      function getBounds() {
        let top = visualViewport?.offsetTop ?? 0;
        let bottom = top + (visualViewport?.height ?? window.innerHeight);
        let left = visualViewport?.offsetLeft ?? 0;
        let right = left + (visualViewport?.width ?? window.innerWidth);
        for (const { element, inline, block } of clipAncestors) {
          const rect = element.getBoundingClientRect();
          if (block) {
            top = Math.max(top, rect.top + element.clientTop);
            bottom = Math.min(bottom, rect.top + element.clientTop + element.clientHeight);
          }
          if (inline) {
            left = Math.max(left, rect.left + element.clientLeft);
            right = Math.min(right, rect.left + element.clientLeft + element.clientWidth);
          }
        }
        const footer = footerRef?.current;
        if (footer) bottom = Math.min(bottom, footer.getBoundingClientRect().top);
        return { top, bottom, left, right };
      }

      function logicalScroll() {
        return Math.max(0, Math.min(max, rtl ? -port.scrollLeft : port.scrollLeft));
      }

      function updateBar() {
        const portRect = port.getBoundingClientRect();
        const shellRect = shell.getBoundingClientRect();
        const gridRect = grid.getBoundingClientRect();
        const portWidth = port.clientWidth;
        const portStart = portRect.left + port.clientLeft;
        const bounds = getBounds();
        const left = Math.max(portStart, bounds.left);
        const right = Math.min(portStart + portWidth, bounds.right);
        const bottom = Math.min(portRect.bottom, bounds.bottom);
        const visible = bottom > Math.max(portRect.top, bounds.top) + 0.5 && right - left > 0.5;
        const contentBottom = gridRect.bottom - virtualTrackClearance;
        const naturalPinnedTop = gridRect.top + pinnedStart;
        const offset = nativeSticky
          ? Math.max(0, port.scrollTop - (virtualized ? pinnedStart : 0))
          : Math.max(0, Math.min(bounds.top - naturalPinnedTop, contentBottom - naturalPinnedTop - pinnedHeight));
        const value = logicalScroll();
        const showBar = max > 0 && visible && (nativeTrack <= 0 || portRect.bottom > bounds.bottom + 0.5);

        if (virtualHeader) {
          if (stickyHeader && !nativeSticky) {
            const naturalTop = virtualHeader.getBoundingClientRect().top - virtualShift;
            const desiredTop = Math.min(contentBottom - pinnedHeight, Math.max(gridRect.top, bounds.top));
            virtualShift = desiredTop - naturalTop;
            virtualHeader.style.translate = `0 ${virtualShift}px`;
          } else {
            virtualShift = 0;
            virtualHeader.style.translate = '';
          }
        }
        if (virtualized) {
          grid.style.setProperty('--_table-scroll-top', `${offset}px`);
          grid.style.setProperty('--_table-scroll-inline', `${value}px`);
        } else if (!nativeSticky) {
          for (const row of nativeRows) row.style.setProperty('--_table-scroll-top', `${offset}px`);
        }
        grid.toggleAttribute('data-scrolled-down', offset > 0.5);
        grid.toggleAttribute('data-scrolled-inline', value > 0.5);
        if (!showBar) {
          // Keep the tab position after the grid. Focusing the grid can ask React Aria
          // to reveal a row and pull the user back into the table.
          if (document.activeElement === bar) afterTrack.current?.focus({ preventScroll: true });
          if (!bar.hidden) bar.hidden = true;
          return;
        }
        if (bar.hidden) bar.hidden = false;

        bar.style.left = `${left - shellRect.left}px`;
        bar.style.width = `${right - left}px`;
        bar.style.bottom = `${shellRect.bottom - bottom}px`;
        bar.style.direction = rtl ? 'rtl' : 'ltr';
        const length = Math.min(right - left, Math.max(24, ((right - left) * portWidth) / (portWidth + max)));
        handle.style.inlineSize = `${length}px`;
        handle.style.insetInlineStart = `${((right - left - length) * value) / max}px`;
        bar.setAttribute('aria-valuemax', String(max));
        bar.setAttribute('aria-valuenow', String(Math.round(value)));
      }

      function measure() {
        clipAncestors = ancestors
          .map(function readOverflow(element) {
            const style = getComputedStyle(element);
            return { element, inline: overflowClips(style.overflowX), block: overflowClips(style.overflowY) };
          })
          .filter(({ inline, block }) => inline || block);
        if (observedFooter !== footerRef?.current) {
          if (observedFooter) resize.unobserve(observedFooter);
          observedFooter = footerRef?.current;
          if (observedFooter) resize.observe(observedFooter);
        }
        const previous = max;
        max = Math.max(0, port.scrollWidth - port.clientWidth);
        const portStyle = getComputedStyle(port);
        rtl = portStyle.direction === 'rtl';
        nativeTrack =
          port.offsetHeight -
          port.clientHeight -
          Number.parseFloat(portStyle.borderTopWidth) -
          Number.parseFloat(portStyle.borderBottomWidth);
        const needsTrackClearance = max > 0 && nativeTrack <= 0;
        port.toggleAttribute('data-table-overlay-scrollbar', needsTrackClearance);
        virtualTrackClearance = virtualized && needsTrackClearance ? Number.parseFloat(portStyle.paddingBlockEnd) : 0;
        nativeSticky = port.scrollHeight > port.clientHeight + 1;
        grid.toggleAttribute('data-native-sticky', nativeSticky);
        pinnedStart = 0;
        const layoutElements = new Set<Element>(
          grid instanceof HTMLTableElement
            ? Array.from(grid.tHead?.rows ?? []).flatMap((row) => Array.from(row.cells))
            : grid.querySelectorAll('[role="columnheader"]')
        );
        if (virtualized) {
          // React Aria sizes this content wrapper independently of the scrollport.
          const content = grid.querySelector(':scope > [role="presentation"]');
          if (content) layoutElements.add(content);
        }
        for (const element of observedLayout) if (!layoutElements.has(element)) resize.unobserve(element);
        for (const element of layoutElements) {
          if (!observedLayout.has(element)) resize.observe(element, { box: 'border-box' });
        }
        observedLayout = layoutElements;
        if (grid instanceof HTMLTableElement) {
          const pins = measurePins(grid, stickyHeader, max ? pinnedColumns : 0, pinnedRows, port.clientWidth);
          pinnedHeight = pins.height;
          nativeRows = pins.rows;
          pinnedStart = pins.start;
        } else {
          positionVirtualPins(grid);
          if (!virtualHeader?.isConnected) {
            virtualHeader = grid
              .querySelector('[role="columnheader"]')
              ?.closest<HTMLElement>('[role="rowgroup"]')?.parentElement;
            virtualShift = 0;
          }
          const currentRows: HTMLElement[] = [];
          let stackedTop = stickyHeader ? (virtualHeader?.offsetHeight ?? 0) : 0;
          if (pinnedRows > 0) {
            for (const row of grid.querySelectorAll('[role="row"]')) {
              if (currentRows.length >= pinnedRows) break;
              const wrapper = row.parentElement;
              const group = row.closest('[role="rowgroup"]')?.parentElement;
              if (wrapper?.style.position !== 'sticky' || !group || row.querySelector('[role="columnheader"]'))
                continue;
              const groupTop = Number.parseFloat(group.style.top) || 0;
              const top = Number.parseFloat(wrapper.style.top) - groupTop;
              if (!stickyHeader && currentRows.length === 0) pinnedStart = groupTop + top;
              const pinTop = pinnedStart + stackedTop - groupTop;
              stackedTop += wrapper.offsetHeight;
              wrapper.toggleAttribute('data-table-virtual-row', true);
              wrapper.style.setProperty('--_table-virtual-row-top', `${top}px`);
              wrapper.style.setProperty('--_table-virtual-row-pin-top', `${pinTop}px`);
              currentRows.push(wrapper);
            }
          }
          for (const row of virtualRows) {
            if (currentRows.includes(row)) continue;
            clearVirtualRow(row);
          }
          virtualRows = currentRows;
          pinnedHeight = stackedTop;
        }
        if (previous === 0 && max > 0) pendingScroll = 0;
      }

      function scheduleUpdate() {
        if (frame) return;
        frame = requestAnimationFrame(function updateFrame() {
          frame = 0;
          if (needsMeasurement) {
            needsMeasurement = false;
            measure();
          }
          updateBar();
        });
      }

      function scheduleMeasure() {
        needsMeasurement = true;
        scheduleUpdate();
      }

      function moveTo(value: number) {
        pendingScroll = Math.max(0, Math.min(max, value));
        port.scrollLeft = rtl ? -pendingScroll : pendingScroll;
        scheduleUpdate();
      }

      function onKeyDown(event: KeyboardEvent) {
        const value = logicalScroll();
        const forward = rtl ? -1 : 1;
        const step = Math.max(24, port.clientWidth * 0.1);
        const positions: Record<string, number> = {
          ArrowLeft: value - forward * step,
          ArrowRight: value + forward * step,
          ArrowDown: value + step,
          ArrowUp: value - step,
          PageDown: value + port.clientWidth,
          PageUp: value - port.clientWidth,
          Home: 0,
          End: max
        };
        if (!(event.key in positions)) return;
        event.preventDefault();
        moveTo(positions[event.key]);
      }

      function onPointerDown(event: PointerEvent) {
        if (event.button !== 0) return;
        const bounds = bar.getBoundingClientRect();
        const length = handle.getBoundingClientRect().width;
        const fromStart = rtl ? bounds.right - event.clientX : event.clientX - bounds.left;
        if (event.target !== handle && bounds.width > length) {
          moveTo(((fromStart - length / 2) / (bounds.width - length)) * max);
        } else {
          pendingScroll = logicalScroll();
        }
        dragging = { id: event.pointerId, x: event.clientX, value: pendingScroll };
        bar.setPointerCapture(event.pointerId);
      }

      function onPointerMove(event: PointerEvent) {
        if (dragging?.id !== event.pointerId) return;
        const range = bar.clientWidth - handle.getBoundingClientRect().width;
        if (range <= 0) return;
        const delta = (event.clientX - dragging.x) * (rtl ? -1 : 1);
        moveTo(dragging.value + (delta / range) * max);
      }

      function onPointerEnd() {
        dragging = undefined;
      }

      function clearVirtualRow(row: HTMLElement) {
        row.removeAttribute('data-table-virtual-row');
        row.style.removeProperty('--_table-virtual-row-top');
        row.style.removeProperty('--_table-virtual-row-pin-top');
      }

      const resize = new ResizeObserver(scheduleMeasure);
      const mutation = new MutationObserver(scheduleMeasure);
      for (const element of new Set([port, grid, ...ancestors])) {
        resize.observe(element);
      }
      for (const ancestor of ancestors) {
        mutation.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style', 'dir'] });
      }
      for (const root of [document.body, document.documentElement]) {
        mutation.observe(root, { attributes: true, attributeFilter: ['dir'] });
      }
      if (grid instanceof HTMLTableElement && grid.tHead) resize.observe(grid.tHead);
      mutation.observe(grid, { childList: true, subtree: true, characterData: true });
      window.addEventListener('scroll', scheduleUpdate, { capture: true, passive: true });
      window.addEventListener('resize', scheduleMeasure, { passive: true });
      visualViewport?.addEventListener('scroll', scheduleUpdate, { passive: true });
      visualViewport?.addEventListener('resize', scheduleMeasure, { passive: true });
      bar.addEventListener('keydown', onKeyDown);
      bar.addEventListener('pointerdown', onPointerDown);
      bar.addEventListener('pointermove', onPointerMove);
      bar.addEventListener('lostpointercapture', onPointerEnd);
      measure();
      updateBar();

      return function stopTracking() {
        cancelAnimationFrame(frame);
        resize.disconnect();
        mutation.disconnect();
        port.removeAttribute('data-table-overlay-scrollbar');
        if (virtualHeader) virtualHeader.style.translate = '';
        for (const row of virtualRows) clearVirtualRow(row);
        window.removeEventListener('scroll', scheduleUpdate, true);
        window.removeEventListener('resize', scheduleMeasure);
        visualViewport?.removeEventListener('scroll', scheduleUpdate);
        visualViewport?.removeEventListener('resize', scheduleMeasure);
        bar.removeEventListener('keydown', onKeyDown);
        bar.removeEventListener('pointerdown', onPointerDown);
        bar.removeEventListener('pointermove', onPointerMove);
        bar.removeEventListener('lostpointercapture', onPointerEnd);
      };
    },
    [stickyHeader, pinnedColumns, pinnedRows, maxBlockSize, footerRef, dir, virtualized]
  );

  return (
    <div ref={surface} className={styles.surface} dir={dir}>
      <div
        ref={viewport}
        className={virtualized ? undefined : styles.port}
        style={virtualized ? undefined : { maxBlockSize }}
      >
        {children}
      </div>
      <div
        ref={track}
        hidden
        role="scrollbar"
        aria-label={scrollbarLabel}
        aria-orientation="horizontal"
        aria-valuemin={0}
        aria-valuemax={0}
        aria-valuenow={0}
        tabIndex={0}
        className={styles.track}
      >
        <span ref={thumb} className={styles.thumb} />
      </div>
      <span ref={afterTrack} tabIndex={-1} className={styles.afterTrack} />
    </div>
  );
}
