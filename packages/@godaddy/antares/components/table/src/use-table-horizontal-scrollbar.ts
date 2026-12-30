import { useLayoutEffect, useRef, type RefObject } from 'react';

import { observePageFlowReflow } from './observe-page-flow-reflow.ts';
import { scrollbarAncestors, scrollbarPosition, visibleScrollbarArea } from './table-scrollbar-geometry.ts';

/** Keeps the horizontal scrollbar in view while the renderer owns both scroll offsets. */
export function useTableHorizontalScrollbar(
  ownerRef: RefObject<HTMLElement | null>,
  gridRef: RefObject<HTMLElement | null>,
  direction: string | undefined
) {
  const scrollbarRef = useRef<HTMLDivElement>(null);
  const insetRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(
    function manageHorizontalScrollbar() {
      const owner = ownerRef.current;
      const grid = gridRef.current;
      const rail = scrollbarRef.current;
      const inset = insetRef.current;
      const strut = rail?.querySelector<HTMLElement>(':scope > div');
      const view = owner?.ownerDocument.defaultView;
      if (!owner || !grid || !rail || !inset || !strut || !view || !CSS.supports('selector(::-webkit-scrollbar)'))
        return;

      const { body, documentElement } = owner.ownerDocument;
      const ancestors = scrollbarAncestors(owner);
      let frame = 0;
      let overflow = false;
      let ownerIntersects = false;
      let lastRailOffset = 0;
      let lastOwnerOffset = 0;
      let measuredRange = 0;

      const hideRail = function hideRail() {
        if (grid.isConnected && rail.ownerDocument.activeElement === rail) {
          grid.focus({ preventScroll: true });
        }
        rail.hidden = true;
      };

      const synchronizeRail = function synchronizeRail() {
        if (rail.hidden) return;
        const left = owner.scrollLeft;
        lastOwnerOffset = left;
        if (rail.scrollLeft !== left) rail.scrollLeft = left;
        lastRailOffset = rail.scrollLeft;
      };

      const position = function position() {
        frame = 0;
        const range = owner.scrollWidth - owner.clientWidth;
        measuredRange = range;
        overflow = range > 0;
        owner.toggleAttribute('data-table-horizontal-scrollbar', overflow);
        if (!overflow) {
          hideRail();
          return;
        }

        // Measure the displayed rail in viewport pixels for clipping and in CSS pixels for placement.
        rail.hidden = false;
        const area = visibleScrollbarArea(
          owner,
          view,
          ancestors,
          rail.getBoundingClientRect().height,
          inset.getBoundingClientRect().height
        );
        if (!area) {
          hideRail();
          return;
        }

        rail.style.direction = getComputedStyle(owner).direction;
        const { left, top, width } = scrollbarPosition(
          area,
          rail.offsetParent as HTMLElement | null,
          rail.offsetHeight
        );
        rail.style.left = `${left}px`;
        rail.style.top = `${top}px`;
        rail.style.width = `${width}px`;
        strut.style.width = `${width + range}px`;
        synchronizeRail();
      };

      const schedule = function schedule() {
        if (!frame) frame = view.requestAnimationFrame(position);
      };

      const onAncestorScroll = function onAncestorScroll(event: Event) {
        const target = event.target;
        if (overflow && target instanceof Node && target !== owner && target.contains(owner)) schedule();
      };

      const onOwnerScroll = function onOwnerScroll() {
        if (rail.hidden || owner.scrollLeft === lastOwnerOffset) return;
        synchronizeRail();
        if (owner.scrollWidth - owner.clientWidth !== measuredRange) schedule();
      };

      const onRailScroll = function onRailScroll() {
        const left = rail.scrollLeft;
        if (rail.hidden || left === lastRailOffset) return;
        lastRailOffset = left;
        owner.scrollLeft = left;
      };

      const syncControls = function syncControls() {
        if (grid.id) rail.setAttribute('aria-controls', grid.id);
        else rail.removeAttribute('aria-controls');
      };

      const resize = new ResizeObserver(schedule);
      const virtualContent = owner === grid ? grid.querySelector(':scope > [role="presentation"]') : null;
      for (const element of new Set([
        owner,
        grid,
        inset,
        virtualContent,
        ...ancestors.filter((element) => element !== body && element !== documentElement)
      ])) {
        if (element) resize.observe(element);
      }
      const intersection = new IntersectionObserver(function updateIntersection([entry]) {
        ownerIntersects = entry.isIntersecting;
        schedule();
      });
      intersection.observe(owner);

      // Inherited direction and clipping can change without a size change or a new Table render.
      const layoutMutation = new MutationObserver(schedule);
      for (const element of [owner, ...ancestors]) {
        layoutMutation.observe(element, {
          attributeFilter: ['class', 'style', 'dir', 'hidden'],
          childList: element !== owner
        });
      }

      const onReflow = function repositionScrollbarAfterReflow() {
        // An intersecting table can gain room for a rail that was hidden by clipping.
        if (overflow && ownerIntersects) schedule();
      };

      // Size and intersection observers can miss a position-only shift of the table.
      const layoutShift =
        typeof PerformanceObserver !== 'undefined' && PerformanceObserver.supportedEntryTypes.includes('layout-shift')
          ? new PerformanceObserver(onReflow)
          : undefined;
      layoutShift?.observe({ type: 'layout-shift' });
      const stopObservingFlow = layoutShift ? undefined : observePageFlowReflow(owner, onReflow);
      owner.addEventListener('scroll', onOwnerScroll, { passive: true });
      rail.addEventListener('scroll', onRailScroll, { passive: true });
      view.addEventListener('scroll', onAncestorScroll, { capture: true, passive: true });
      view.addEventListener('transitionend', onAncestorScroll, true);
      view.addEventListener('resize', schedule);
      view.visualViewport?.addEventListener('resize', schedule);
      view.visualViewport?.addEventListener('scroll', schedule);
      // React Aria owns the rendered ID and may change it without replacing the grid.
      const gridIdObserver = new MutationObserver(syncControls);
      gridIdObserver.observe(grid, { attributeFilter: ['id'] });
      syncControls();
      position();

      return function stopHorizontalScrollbar() {
        view.cancelAnimationFrame(frame);
        resize.disconnect();
        intersection.disconnect();
        layoutMutation.disconnect();
        layoutShift?.disconnect();
        stopObservingFlow?.();
        gridIdObserver.disconnect();
        rail.removeAttribute('aria-controls');
        owner.removeEventListener('scroll', onOwnerScroll);
        rail.removeEventListener('scroll', onRailScroll);
        view.removeEventListener('scroll', onAncestorScroll, true);
        view.removeEventListener('transitionend', onAncestorScroll, true);
        view.removeEventListener('resize', schedule);
        view.visualViewport?.removeEventListener('resize', schedule);
        view.visualViewport?.removeEventListener('scroll', schedule);
        owner.removeAttribute('data-table-horizontal-scrollbar');
        rail.hidden = true;
      };
    },
    [ownerRef, gridRef, direction]
  );

  return { scrollbarRef, insetRef };
}
