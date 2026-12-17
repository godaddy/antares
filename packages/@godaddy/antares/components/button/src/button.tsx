import React, { type Context, forwardRef, useRef, useMemo } from 'react';
import { cva, type VariantProps } from 'cva';
import { mergeRefs } from '@react-aria/utils';
import {
  Button as RACButton,
  ButtonContext as RACButtonContext,
  type ButtonProps as RACButtonProps,
  type ContextValue,
  Link as RACLink,
  type LinkProps as RACLinkProps,
  Provider as RACProvider,
  TextContext as RACTextContext,
  useSlottedContext
} from 'react-aria-components';
import { getAccessibleName, useAgentRegistration } from '#components/_internal/agent';
import { textTreatmentClassName } from '#components/_internal/typography';
import { Icon } from '#components/icon';
import { useDeclaredSize } from '#components/size-provider';
import { Text } from '#components/text';
import { composeClassName } from '#utils/render-props.ts';
import styles from './index.module.css';

export const buttonFieldTypographyClassName = styles.fieldTypography;

const buttonVariants = cva(styles.button, {
  variants: {
    variant: {
      primary: styles.primary,
      secondary: styles.secondary,
      tertiary: styles.tertiary,
      critical: styles.critical,
      inline: styles.inline,
      minimal: styles.minimal,
      control: styles.control,
      trigger: styles.trigger
    },
    size: {
      sm: styles.sm,
      md: styles.md,
      lg: styles.lg
    }
  },
  defaultVariants: {
    variant: 'tertiary'
  }
});

type ButtonVariantProps = VariantProps<typeof buttonVariants>;
type ButtonVariant = ButtonVariantProps['variant'];
type LinkButtonVariant = Exclude<ButtonVariant, 'control' | 'trigger'>;

/**
 * The button's label region: shadows an ancestor's `TextContext` so a composed `Text` keeps the
 * button's own type. Stays `undefined` when the caller passes no children, so children a parent
 * publishes per slot still reach the button.
 */
function buttonLabel(children: React.ReactNode) {
  if (children === undefined) return children;

  return (
    <RACProvider values={[[RACTextContext, { className: textTreatmentClassName('inherit') }]]}>{children}</RACProvider>
  );
}

interface BaseButtonProps<V extends ButtonVariant = ButtonVariant> {
  /** The variant of the button. */
  variant?: V;

  /** The size of the button. Follows the size scope when omitted. */
  size?: ButtonVariantProps['size'];

  /** The content of the button. */
  children?: React.ReactNode;
}

export interface ButtonProps extends BaseButtonProps, Omit<RACButtonProps, 'children' | 'isPending'> {}

export const ButtonContext = RACButtonContext as Context<ContextValue<ButtonProps, HTMLButtonElement>>;

type ButtonPresentationProps = Pick<ButtonProps, 'variant' | 'size'>;

/** Triggers an action. A parent may publish `variant`/`size` per slot; local props win. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(props, ref) {
  const { variant, size, className, children, slot, ...rest } = props;
  const inherited = useSlottedContext(ButtonContext, slot) as ButtonPresentationProps | null | undefined;
  const declared = useDeclaredSize();
  const resolvedVariant = variant ?? inherited?.variant;
  // Field parts (a trigger, or a control a field publishes) follow the field's scale.
  const isFieldPart = resolvedVariant === 'trigger' || inherited?.variant === 'control';
  const resolvedSize = size ?? inherited?.size ?? (isFieldPart ? undefined : declared);

  const internalRef = useRef<HTMLButtonElement>(null);
  const composedRef = useMemo(() => mergeRefs(ref, internalRef), [ref]);
  useAgentRegistration(
    internalRef,
    {
      kind: 'button',
      label: () => (internalRef.current ? getAccessibleName(internalRef.current) : null),
      actions: {
        press: () => rest.onPress?.({} as never)
      },
      state: () => ({
        disabled: rest.isDisabled === true
      })
    },
    !isFieldPart
  );

  return (
    <RACButton
      {...rest}
      ref={composedRef}
      slot={slot}
      className={composeClassName(className, buttonVariants({ variant: resolvedVariant, size: resolvedSize }))}
    >
      {buttonLabel(children)}
    </RACButton>
  );
});

export interface LinkButtonProps extends BaseButtonProps<LinkButtonVariant>, Omit<RACLinkProps, 'children'> {
  /** Shows an external icon and defaults to opening a new tab. Explicit target and rel override the defaults. */
  isExternal?: boolean;
}

/**
 * A LinkButton is a link that looks like a button.
 *
 * @param props - The properties {@link LinkButtonProps} passed to the component.
 */
export const LinkButton = forwardRef<HTMLAnchorElement, LinkButtonProps>(function LinkButton(props, ref) {
  const {
    variant,
    size,
    className,
    children,
    isExternal,
    target = isExternal ? '_blank' : undefined,
    rel = isExternal ? 'noopener noreferrer' : undefined,
    ...rest
  } = props;
  const resolvedSize = useDeclaredSize(size ?? undefined);

  return (
    <RACLink
      {...rest}
      ref={ref}
      className={composeClassName(className, buttonVariants({ variant, size: resolvedSize }))}
      target={target}
      rel={rel}
    >
      {buttonLabel(isExternal && typeof children === 'string' ? <Text>{children}</Text> : children)}
      {isExternal ? <Icon icon="window-new" /> : null}
    </RACLink>
  );
});
