import { useContext, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  Button as RACButton,
  ButtonContext as RACButtonContext,
  ComboBox as RACComboBox,
  ComboBoxStateContext as RACComboBoxStateContext,
  type ComboBoxProps as RACComboBoxProps,
  type ComboBoxRenderProps as RACComboBoxRenderProps,
  type Key as RACKey,
  ListBox as RACListBox,
  ListBoxItem as RACListBoxItem,
  type ListBoxItemProps as RACListBoxItemProps,
  type ListBoxProps as RACListBoxProps,
  Popover as RACPopover,
  type PopoverProps as RACPopoverProps,
  Provider as RACProvider,
  composeRenderProps,
  useSlottedContext
} from 'react-aria-components';
import { InputContext } from '#components/input';
import { LabelContext } from '#components/label';
import { Flex, type FlexOwnProps } from '#components/layout/flex';
import { GroupContext } from '#components/structure';
import { composeClassName } from '#utils/render-props.ts';
import fieldStyles from '../../_internal/field-styles/index.module.css';
import styles from './index.module.css';

export interface ComboBoxProps<T extends object>
  extends Omit<RACComboBoxProps<T, 'single'>, 'children'>,
    Omit<FlexOwnProps, 'as' | 'className'> {
  /** Field interior. Pass a function to read render props such as `isOpen`. */
  children: ReactNode | ((renderProps: RACComboBoxRenderProps) => ReactNode);
}

/** Publishes field chrome and inline-autocomplete behavior for the ComboBox. */
function ComboBoxBody({ children }: { children: ReactNode }) {
  const label = useSlottedContext(LabelContext) ?? {};
  const input = useSlottedContext(InputContext) ?? {};
  const group = useSlottedContext(GroupContext) ?? {};
  const state = useContext(RACComboBoxStateContext);
  const stateRef = useRef(state);
  stateRef.current = state;
  const inputValue = state?.inputValue ?? '';
  const isOpen = state?.isOpen ?? false;
  const focusedKey = state?.selectionManager.focusedKey ?? null;

  const arrowPressed = useRef(false);
  /** True when the current suggestion came from arrow navigation, not prefix auto-complete. */
  const isArrowNav = useRef(false);
  /** After Backspace/Delete, suppress auto-complete until the next character is typed. */
  const suppressRef = useRef(false);
  const [suggestionText, setSuggestionText] = useState<string | null>(null);

  useEffect(
    function resetSuggestion() {
      setSuggestionText(null);
      isArrowNav.current = false;
    },
    [inputValue, isOpen]
  );

  useEffect(
    function highlightFirstMatch() {
      if (!isOpen || !isTyping(stateRef.current) || suppressRef.current) return;
      const current = stateRef.current;
      if (!current) return;
      let key = current.collection.getFirstKey();
      while (key != null && current.collection.getItem(key)?.type !== 'item') key = current.collection.getKeyAfter(key);
      if (key != null) {
        const text = current.collection.getItem(key)?.textValue;
        if (text && text.toLowerCase().startsWith(current.inputValue.toLowerCase())) {
          isArrowNav.current = false;
          setSuggestionText(text);
        }
      }
      // React Aria clears the focused key after this commit, so set it on the next frame.
      const frame = requestAnimationFrame(function focusFirst() {
        const c = stateRef.current;
        if (!c) return;
        let k = c.collection.getFirstKey();
        while (k != null && c.collection.getItem(k)?.type !== 'item') k = c.collection.getKeyAfter(k);
        c.selectionManager.setFocusedKey(k);
      });
      return function cancel() {
        cancelAnimationFrame(frame);
      };
    },
    [inputValue, isOpen]
  );

  useEffect(
    function trackKeyboardFocus() {
      if (arrowPressed.current && focusedKey != null) {
        const text = state?.collection.getItem(focusedKey)?.textValue;
        isArrowNav.current = true;
        setSuggestionText(text ?? null);
      }
      arrowPressed.current = false;
    },
    [focusedKey, state?.collection]
  );

  const canHighlight =
    suggestionText != null && inputValue !== '' && suggestionText.toLowerCase().startsWith(inputValue.toLowerCase());

  const showSuggestion = canHighlight || (isArrowNav.current && suggestionText != null);

  useLayoutEffect(
    function selectAutoComplete() {
      if (!canHighlight || !suggestionText) return;
      const el = document.activeElement;
      if (el instanceof HTMLInputElement) {
        el.setSelectionRange(inputValue.length, suggestionText.length);
      }
    },
    [canHighlight, suggestionText, inputValue]
  );

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      arrowPressed.current = true;
      suppressRef.current = false;
    } else if (event.key === 'Backspace' || event.key === 'Delete') {
      if (suggestionText != null) {
        event.preventDefault();
        if (!canHighlight) {
          state?.setInputValue(suggestionText.slice(0, -1));
        }
        setSuggestionText(null);
        isArrowNav.current = false;
      }
      suppressRef.current = true;
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft' || event.key === 'Home' || event.key === 'End') {
      if (suggestionText != null) {
        state?.setInputValue(suggestionText);
        setSuggestionText(null);
        isArrowNav.current = false;
        suppressRef.current = true;
      }
    } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) {
      // When arrow-navigated to a non-prefix option, typing continues from the
      // original search text rather than appending to the displayed option name.
      if (isArrowNav.current && !canHighlight && suggestionText != null) {
        event.preventDefault();
        setSuggestionText(null);
        isArrowNav.current = false;
        state?.setInputValue(inputValue + event.key);
      }
      suppressRef.current = false;
    }
    input.onKeyDown?.(event);
  }

  return (
    <RACProvider
      values={[
        [LabelContext, { ...label, className: composeClassName(label.className, styles.label) }],
        [
          InputContext,
          {
            ...input,
            value: showSuggestion ? suggestionText : input.value,
            onKeyDown,
            className: composeClassName(input.className, styles.input)
          }
        ],
        [GroupContext, { ...group, className: composeClassName(group.className, styles.group) }]
      ]}
    >
      {children}
    </RACProvider>
  );
}

type ComboBoxState = NonNullable<React.ContextType<typeof RACComboBoxStateContext>>;

function isTyping(state: ComboBoxState | null) {
  if (!state || state.inputValue === '') return false;
  return state.inputValue !== (state.selectedItems[0]?.textValue ?? '');
}

/**
 * A combo box that combines a text input with a filterable list of options. The label floats
 * inside the field. Compose `Label`, `Group` with `Input` and `ComboBoxControl`,
 * `ComboBoxOptions`, and an optional description or `FieldError`.
 *
 * @example
 * ```tsx
 * <ComboBox>
 *   <Label>Country</Label>
 *   <Group>
 *     <Input />
 *     <ComboBoxControl />
 *   </Group>
 *   <ComboBoxOptions>
 *     <ComboBoxItem id="us">United States</ComboBoxItem>
 *     <ComboBoxItem id="gb">United Kingdom</ComboBoxItem>
 *   </ComboBoxOptions>
 * </ComboBox>
 * ```
 */
export function ComboBox<T extends object>(props: ComboBoxProps<T>) {
  const { children, className, gap = '8px', ...racProps } = props;

  return (
    <Flex
      direction="column"
      gap={gap}
      {...racProps}
      as={RACComboBox as typeof RACComboBox<T, 'single'>}
      className={composeClassName(className, fieldStyles.field, styles.comboBox)}
    >
      {composeRenderProps(children, function body(node) {
        return <ComboBoxBody>{node}</ComboBoxBody>;
      })}
    </Flex>
  );
}

export interface ComboBoxControlProps {
  /** Accessible name of the clear button. @default 'Clear' */
  clearLabel?: string;
}

/**
 * The trailing control of a ComboBox: a clear button (⊗) shown whenever the input contains
 * text — whether the user typed it or a selection filled it in.
 */
export function ComboBoxControl({ clearLabel = 'Clear' }: ComboBoxControlProps) {
  const state = useContext(RACComboBoxStateContext);
  if (!state?.inputValue) return null;

  function clear() {
    state?.setSelectedKey(null);
    state?.setInputValue('');
  }

  // Cleared context so React Aria does not wire this up as the open/close toggle.
  return (
    <RACButtonContext.Provider value={null}>
      <RACButton className={styles.control} aria-label={clearLabel} preventFocusOnPress onPress={clear}>
        <svg viewBox="0 0 24 24" width={24} height={24} aria-hidden="true" fill="currentColor">
          <path d="M12 21.75A9.75 9.75 0 1121.75 12 9.761 9.761 0 0112 21.75zm0-18A8.25 8.25 0 1020.25 12 8.26 8.26 0 0012 3.75z" />
          <path d="M15.53 8.47a.75.75 0 00-1.06 0L12 10.94 9.53 8.47a.75.75 0 00-1.06 1.06L10.94 12l-2.47 2.47a.75.75 0 101.06 1.06L12 13.06l2.47 2.47a.75.75 0 001.06-1.06L13.06 12l2.47-2.47a.75.75 0 000-1.06z" />
        </svg>
      </RACButton>
    </RACButtonContext.Provider>
  );
}

export interface ComboBoxOptionsProps<T extends object = object> extends Omit<RACListBoxProps<T>, 'slot'> {
  /** Props for the popover layer that positions the list. */
  popoverProps?: Omit<RACPopoverProps, 'children'>;

  /** Maximum height of the options list in pixels, padding included. @default 340 */
  maxHeight?: number;
}

/**
 * The options of a ComboBox, rendered in a popover the width of the field. `ComboBoxItem`s go
 * here, or pass `items` with a render function for a dynamic collection.
 */
export function ComboBoxOptions<T extends object = object>(props: ComboBoxOptionsProps<T>) {
  const { popoverProps, maxHeight = 340, className, style, renderEmptyState, ...listBoxProps } = props;

  // No dialog here: focus has to stay in the input while the list is open.
  return (
    <RACPopover
      offset={8}
      containerPadding={16}
      {...popoverProps}
      className={composeClassName(popoverProps?.className, styles.overlay)}
    >
      <RACListBox
        {...listBoxProps}
        renderEmptyState={
          renderEmptyState &&
          function emptyState(values) {
            return (
              <div className={styles.item} data-disabled="true">
                {renderEmptyState(values)}
              </div>
            );
          }
        }
        className={composeClassName(className, styles.listBox)}
        style={composeRenderProps(style, function listStyle(own) {
          return { maxBlockSize: maxHeight, ...own };
        })}
      />
    </RACPopover>
  );
}

export interface ComboBoxItemProps extends RACListBoxItemProps {}

/** One option inside a ComboBox. */
export function ComboBoxItem(props: ComboBoxItemProps) {
  const { textValue, children, className, ...rest } = props;

  return (
    <RACListBoxItem
      textValue={textValue ?? (typeof children === 'string' ? children : undefined)}
      {...rest}
      className={composeClassName(className, styles.item)}
    >
      {children}
    </RACListBoxItem>
  );
}

export type ComboBoxKey = RACKey;
