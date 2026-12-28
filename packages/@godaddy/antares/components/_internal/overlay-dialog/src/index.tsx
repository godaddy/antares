import { forwardRef, useContext, type ElementType, type ReactNode } from 'react';
import { cx } from 'cva';
import {
  Dialog as RACDialog,
  type DialogProps as RACDialogProps,
  HeadingContext as RACHeadingContext,
  type HeadingProps as RACHeadingProps,
  Provider as RACProvider
} from 'react-aria-components';
import { CloseButtonContext } from '#components/button';
import { Grid, type GridOwnProps } from '#components/layout/grid';
import { SizeProvider, sizeScaleClassName, useDeclaredSize, type ScaleSize } from '#components/size-provider';
import { HeaderContext, ContentContext, FooterContext, ButtonGroupContext } from '#components/structure';
import { composeClassName } from '#utils/render-props.ts';
import styles from './index.module.css';

export interface OverlayDialogProps
  extends Omit<GridOwnProps, 'as' | 'areas' | 'columns' | 'rows'>,
    Omit<RACDialogProps, 'children'> {
  /** Size of the overlay's interior. Follows the size around the overlay when omitted. */
  size?: ScaleSize;

  /** The dialog primitive to render, for overlays whose dialog is a RAC `Dialog` variant. @default RACDialog */
  as?: ElementType;

  /** The regions of the overlay, in any order. */
  children?: ReactNode;
}

// An overlay may set `--_overlay-*` on the dialog to retune the shell. Unset, every region keeps the
// size scale's `--_size-*` values.
const padding = 'var(--_overlay-padding, var(--_size-padding))';
const gap = 'var(--_overlay-gap, var(--_size-gap))';

type HeadingSlots = { slots: Record<string | symbol, RACHeadingProps> };

/** Wires the regions, and merges the title tier into React Aria's title slot so its id survives. */
function OverlayRegions({ children }: { children?: ReactNode }) {
  const { slots } = useContext(RACHeadingContext) as HeadingSlots;
  const title = { ...slots.title, className: cx(slots.title.className, styles.titleTier) };

  return (
    <RACProvider
      values={[
        // An overlay owns its close control, so one opened inside a Modal does not inherit the Modal's preset.
        [CloseButtonContext, null],
        [RACHeadingContext, { slots: { ...slots, title } }],
        [HeaderContext, { padding, gap, className: styles.header }],
        [
          ContentContext,
          { gap: 'var(--_size-padding)', inlinePadding: padding, blockPadding: gap, className: styles.content }
        ],
        [
          FooterContext,
          { gap: 'var(--_size-padding)', inlinePadding: padding, blockPadding: gap, className: styles.footer }
        ],
        [ButtonGroupContext, { gap: 'var(--_overlay-buttons-gap, var(--_size-gap))', className: styles.buttons }]
      ]}
    >
      {children}
    </RACProvider>
  );
}

/**
 * Internal shell shared by `Modal`, `Drawer`, and `Popover`: a RAC `Dialog` laid out as the
 * region grid, with the region contexts wired to it.
 *
 * The grid and the contexts are two halves of one mechanism (the CSS defines the areas, the
 * contexts hand each region its `grid-area` class), so they live together here rather than being
 * copied into each overlay, where they could drift apart.
 *
 * It is a size scope, and re-applies the declared size across the portal.
 *
 * @param props - {@link OverlayDialogProps}
 */
export const OverlayDialog = forwardRef<HTMLElement, OverlayDialogProps>(function OverlayDialog(props, ref) {
  const { className, children, size: sizeProp, as = RACDialog, ...rest } = props;
  const size = useDeclaredSize(sizeProp);

  return (
    <SizeProvider size={size}>
      <Grid
        as={as}
        {...rest}
        ref={ref}
        className={composeClassName(className, styles.dialog, sizeScaleClassName(size))}
      >
        <OverlayRegions>{children}</OverlayRegions>
      </Grid>
    </SizeProvider>
  );
});
