import { createContext, forwardRef, type RefObject, type ReactNode } from 'react';
import { mergeProps } from 'react-aria';
import {
  type ContextValue,
  Tooltip as RACTooltip,
  type TooltipProps as RACTooltipProps,
  TooltipTrigger as RACTooltipTrigger,
  type TooltipTriggerComponentProps as RACTooltipTriggerProps,
  OverlayArrow as RACOverlayArrow,
  type SlotProps,
  useSlottedContext
} from 'react-aria-components';
import { useTypographyClassName } from '#components/_internal/typography';
import { Flex } from '#components/layout/flex';
import { composeClassName } from '#utils/render-props.ts';
import styles from './index.module.css';

// Allow for the 6px radius, Box's 1px transparent border, and position rounding.
const ARROW_BOUNDARY_OFFSET = 8;

export interface TooltipTriggerProps extends RACTooltipTriggerProps, SlotProps {
  /** The delay time in milliseconds for the tooltip to show up on hover. @default 250 */
  delay?: number;

  /** The delay time in milliseconds for the tooltip to close. @default 250 */
  closeDelay?: number;
}

export interface TooltipProps extends RACTooltipProps {
  /** The content to display inside the tooltip. */
  children?: ReactNode;

  /** The placement of the tooltip relative to the trigger. */
  placement?: RACTooltipProps['placement'];

  /** Whether to hide the arrow. */
  hideArrow?: boolean;

  /**
   * The ref for the element which the tooltip positions itself with respect to.
   * When used within `TooltipTrigger` component, this is set automatically.
   */
  triggerRef?: RefObject<Element | null>;
}

/**
 * A tooltip component that displays a description on hover or focus.
 *
 * @param props - {@link TooltipProps}
 */
export const Tooltip = forwardRef<HTMLDivElement, TooltipProps>(function Tooltip(props, ref) {
  const { className, children, hideArrow, ...rest } = props;
  const typography = useTypographyClassName('text', { size: 'sm' });

  return (
    <Flex
      as={RACTooltip}
      ref={ref}
      elevation="overlay"
      arrowBoundaryOffset={hideArrow ? undefined : ARROW_BOUNDARY_OFFSET}
      data-noarrow={hideArrow}
      {...rest}
      className={composeClassName(className, styles.tooltip, typography)}
    >
      {hideArrow ? null : (
        <RACOverlayArrow className={styles.arrow}>
          <svg aria-hidden="true" className={styles.arrowShape} clipPath={'path("M0 0 H10 V1 L5 7 L0 1 Z")'} />
        </RACOverlayArrow>
      )}
      {children}
    </Flex>
  );
});

/**
 * Lets a parent control the open state of a slotted `TooltipTrigger`. The trigger's own `isOpen` wins, and both
 * `onOpenChange` handlers run.
 */
export const TooltipTriggerContext =
  createContext<ContextValue<Pick<TooltipTriggerProps, 'isOpen' | 'onOpenChange'>, never>>(null);

/**
 * Tooltip trigger component.
 *
 * @param props - {@link TooltipTriggerProps}
 */
export const TooltipTrigger = function TooltipTrigger(props: TooltipTriggerProps) {
  const { slot, ...local } = props;
  const { delay = 250, closeDelay = 250, ...rest } = mergeProps(useSlottedContext(TooltipTriggerContext, slot), local);

  return <RACTooltipTrigger delay={delay} closeDelay={closeDelay} {...rest} />;
};
