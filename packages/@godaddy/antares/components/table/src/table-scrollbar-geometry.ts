const clipsOverflow = /^(auto|scroll|hidden|clip|overlay)$/;

/** Ancestors that can supply a clipping boundary or the table's reading direction. */
export function scrollbarAncestors(owner: HTMLElement) {
  const ancestors: HTMLElement[] = [];
  for (let element = owner.parentElement; element; element = element.parentElement) ancestors.push(element);
  return ancestors;
}

function scaledBounds(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return {
    rect,
    scaleX: element.offsetWidth ? rect.width / element.offsetWidth : 1,
    scaleY: element.offsetHeight ? rect.height / element.offsetHeight : 1
  };
}

/** Intersects the table with the visual viewport and its current clipping ancestors in viewport pixels. */
export function visibleScrollbarArea(
  owner: HTMLElement,
  view: Window,
  ancestors: HTMLElement[],
  scrollbarHeight: number,
  bottomInset: number
) {
  const document = owner.ownerDocument;
  const { rect: bounds, scaleX } = scaledBounds(owner);
  const viewport = view.visualViewport;
  const viewportLeft = viewport?.offsetLeft ?? 0;
  const viewportTop = viewport?.offsetTop ?? 0;
  const ownerLeft = bounds.left + owner.clientLeft * scaleX;
  let left = Math.max(viewportLeft, ownerLeft);
  let right = Math.min(
    viewportLeft + (viewport?.width ?? document.documentElement.clientWidth),
    ownerLeft + owner.clientWidth * scaleX
  );
  let top = Math.max(viewportTop, bounds.top);
  let clipBottom = viewportTop + (viewport?.height ?? document.documentElement.clientHeight);
  for (const element of ancestors) {
    if (element === document.body || element === document.documentElement) break;

    const { overflowX, overflowY } = getComputedStyle(element);
    const inline = clipsOverflow.test(overflowX);
    const block = clipsOverflow.test(overflowY);
    if (!inline && !block) continue;

    const { rect, scaleX, scaleY } = scaledBounds(element);
    if (inline) {
      const clientLeft = rect.left + element.clientLeft * scaleX;
      left = Math.max(left, clientLeft);
      right = Math.min(right, clientLeft + element.clientWidth * scaleX);
    }
    if (block) {
      const clientTop = rect.top + element.clientTop * scaleY;
      top = Math.max(top, clientTop);
      clipBottom = Math.min(clipBottom, clientTop + element.clientHeight * scaleY);
    }
  }
  const bottom = Math.min(bounds.bottom, clipBottom) - bottomInset;
  if (right <= left || bottom - top < scrollbarHeight) return null;
  return { left, right, bottom };
}

/** Converts viewport coordinates into the local coordinates of a transformed or scrolled containing block. */
export function scrollbarPosition(
  { left, right, bottom }: NonNullable<ReturnType<typeof visibleScrollbarArea>>,
  containingBlock: HTMLElement | null,
  scrollbarHeight: number
) {
  if (!containingBlock) return { left, top: bottom - scrollbarHeight, width: right - left };

  const { rect, scaleX, scaleY } = scaledBounds(containingBlock);
  return {
    left: (left - rect.left) / scaleX - containingBlock.clientLeft + containingBlock.scrollLeft,
    top: (bottom - rect.top) / scaleY - containingBlock.clientTop + containingBlock.scrollTop - scrollbarHeight,
    width: (right - left) / scaleX
  };
}
