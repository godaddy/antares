const clipsOverflow = /^(auto|scroll|hidden|clip|overlay)$/;

interface ScrollClip {
  element: HTMLElement;
  inline: boolean;
  block: boolean;
}

export function scrollClips(owner: HTMLElement) {
  const clips: ScrollClip[] = [];
  for (
    let element = owner.parentElement;
    element && element !== owner.ownerDocument.body;
    element = element.parentElement
  ) {
    const { overflowX, overflowY } = getComputedStyle(element);
    const inline = clipsOverflow.test(overflowX);
    const block = clipsOverflow.test(overflowY);
    if (inline || block) clips.push({ element, inline, block });
  }
  return clips;
}

/** Intersects the table with the visual viewport and each clipping ancestor. */
export function visibleScrollbarArea(
  owner: HTMLElement,
  view: Window,
  clips: ScrollClip[],
  rail: HTMLElement,
  bottomInset: number
) {
  const document = owner.ownerDocument;
  const bounds = owner.getBoundingClientRect();
  const viewport = view.visualViewport;
  const viewportLeft = viewport?.offsetLeft ?? 0;
  const viewportTop = viewport?.offsetTop ?? 0;
  let left = Math.max(viewportLeft, bounds.left + owner.clientLeft);
  let right = Math.min(
    viewportLeft + (viewport?.width ?? document.documentElement.clientWidth),
    bounds.left + owner.clientLeft + owner.clientWidth
  );
  let top = Math.max(viewportTop, bounds.top);
  let clipBottom = viewportTop + (viewport?.height ?? document.documentElement.clientHeight);
  for (const { element, inline, block } of clips) {
    const rect = element.getBoundingClientRect();
    if (inline) {
      left = Math.max(left, rect.left + element.clientLeft);
      right = Math.min(right, rect.left + element.clientLeft + element.clientWidth);
    }
    if (block) {
      top = Math.max(top, rect.top + element.clientTop);
      clipBottom = Math.min(clipBottom, rect.top + element.clientTop + element.clientHeight);
    }
  }
  const height = Number.parseFloat(getComputedStyle(rail).blockSize);
  const bottom = Math.min(bounds.bottom, clipBottom) - bottomInset;
  if (right <= left || bottom - top < height) return null;
  return { left, right, bottom, height };
}

/** Converts viewport coordinates into the local coordinates of a transformed overlay. */
export function scrollbarPosition(
  { left, right, bottom, height }: NonNullable<ReturnType<typeof visibleScrollbarArea>>,
  containingBlock: HTMLElement | null
) {
  const origin = containingBlock?.getBoundingClientRect();
  const scaleX = origin && containingBlock?.offsetWidth ? origin.width / containingBlock.offsetWidth : 1;
  const scaleY = origin && containingBlock?.offsetHeight ? origin.height / containingBlock.offsetHeight : 1;
  const width = (right - left) / scaleX;
  return {
    left: (left - (origin?.left ?? 0)) / scaleX - (containingBlock?.clientLeft ?? 0),
    top: (bottom - (origin?.top ?? 0)) / scaleY - (containingBlock?.clientTop ?? 0) - height,
    width
  };
}
