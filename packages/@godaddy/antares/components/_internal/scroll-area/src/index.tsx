import { forwardRef, useEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { useLocale } from 'react-aria-components';
import { mergeRefs } from '@react-aria/utils';
import { Button, type ButtonProps } from '#components/button';
import { Box } from '#components/layout/box';
import { Flex, type FlexProps } from '#components/layout/flex';
import { Icon } from '#components/icon';
import { composeClassName } from '#utils/render-props.ts';
import styles from './index.module.css';

const PAGE_SCROLL_SHARE_OF_VIEWPORT = 0.8;

/** The direction a scroll control moves in reading order. */
export type ScrollAction = 'previous' | 'next';

/** Props for {@link ScrollArea}. Layout props land on the outer shell. */
export interface ScrollAreaProps extends Omit<FlexProps<'div'>, 'as' | 'children' | 'dir' | 'direction' | 'wrap'> {
  children?: ReactNode;
  labels: { previous: string; next: string };
  getScrollDelta?: (viewport: HTMLDivElement, action: ScrollAction, isRTL: boolean) => number | undefined;
  viewportProps?: Pick<HTMLAttributes<HTMLDivElement>, 'className'>;
  controlsProps?: Pick<HTMLAttributes<HTMLDivElement>, 'className'>;
  buttonProps?: Pick<ButtonProps, 'variant' | 'size' | 'className'>;
}

interface OverflowState {
  readonly hasOverflow: boolean;
  readonly canScrollPrevious: boolean;
  readonly canScrollNext: boolean;
}

function readOverflow(shell: HTMLElement, viewport: HTMLDivElement): OverflowState {
  const maxScroll = viewport.scrollWidth - viewport.clientWidth;
  const position = Math.abs(viewport.scrollLeft);
  return {
    hasOverflow: viewport.scrollWidth > shell.clientWidth + 1,
    canScrollPrevious: position > 1,
    canScrollNext: position < maxScroll - 2
  };
}

function isSameOverflow(a: OverflowState, b: OverflowState) {
  return (
    a.hasOverflow === b.hasOverflow &&
    a.canScrollPrevious === b.canScrollPrevious &&
    a.canScrollNext === b.canScrollNext
  );
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * A horizontal scroll area that fades each edge with more content to reveal and adds previous and
 * next controls while its content overflows. The controls scroll 80% of the viewport, or straight to
 * the end when the rest fits in view, unless `getScrollDelta` returns a distance, and scroll
 * instantly when the user prefers reduced motion.
 *
 * @param props - The properties {@link ScrollAreaProps} passed to the component.
 */
export const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(function ScrollArea(props, ref) {
  const { children, labels, getScrollDelta, viewportProps, controlsProps, buttonProps, className, ...rest } = props;
  const { direction } = useLocale();
  const isRTL = direction === 'rtl';
  const shellRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const mergedShellRef = useMemo(() => mergeRefs(shellRef, ref), [ref]);
  const [state, setState] = useState<OverflowState>({
    hasOverflow: false,
    canScrollPrevious: false,
    canScrollNext: false
  });

  useEffect(function observeOverflow() {
    const shell = shellRef.current;
    const viewport = viewportRef.current;
    if (!shell || !viewport) return;

    function update() {
      if (!shell || !viewport) return;
      const next = readOverflow(shell, viewport);
      setState((previous) => (isSameOverflow(previous, next) ? previous : next));
    }

    const resizes = new ResizeObserver(update);
    function observeContent() {
      if (!shell || !viewport) return;
      resizes.disconnect();
      resizes.observe(shell);
      resizes.observe(viewport);
      for (const child of viewport.children) resizes.observe(child);
      update();
    }

    const swaps = new MutationObserver(observeContent);
    swaps.observe(viewport, { childList: true });
    viewport.addEventListener('scroll', update, { passive: true });
    observeContent();
    return function cleanup() {
      resizes.disconnect();
      swaps.disconnect();
      viewport.removeEventListener('scroll', update);
    };
  }, []);

  function scroll(action: ScrollAction) {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const position = Math.abs(viewport.scrollLeft);
    const remaining = action === 'next' ? viewport.scrollWidth - viewport.clientWidth - position : position;
    const page = remaining <= viewport.clientWidth ? remaining : viewport.clientWidth * PAGE_SCROLL_SHARE_OF_VIEWPORT;
    const fallback = (action === 'next') !== isRTL ? page : -page;
    const left = getScrollDelta?.(viewport, action, isRTL) ?? fallback;
    viewport.scrollBy({ left, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  return (
    <Flex {...rest} ref={mergedShellRef} className={composeClassName(className, styles.shell)} dir={direction}>
      <Box
        ref={viewportRef}
        className={composeClassName(viewportProps?.className, styles.viewport)}
        data-overflow-start={state.canScrollPrevious || undefined}
        data-overflow-end={state.canScrollNext || undefined}
      >
        {children}
      </Box>
      {state.hasOverflow ? (
        <Flex
          className={composeClassName(controlsProps?.className, styles.controls)}
          flex="0 0 auto"
          alignItems="center"
          alignSelf="stretch"
        >
          <Button
            {...buttonProps}
            size={buttonProps?.size ?? 'md'}
            aria-label={labels.previous}
            isDisabled={!state.canScrollPrevious}
            onPress={() => scroll('previous')}
          >
            <Icon icon="chevron-left" width={16} height={16} />
          </Button>
          <Button
            {...buttonProps}
            size={buttonProps?.size ?? 'md'}
            aria-label={labels.next}
            isDisabled={!state.canScrollNext}
            onPress={() => scroll('next')}
          >
            <Icon icon="chevron-right" width={16} height={16} />
          </Button>
        </Flex>
      ) : null}
    </Flex>
  );
});
