import { forwardRef, useContext, type ContextType, type ReactNode } from 'react';
import {
  ButtonContext as RACButtonContext,
  Cell as RACCell,
  DEFAULT_SLOT,
  Provider as RACProvider,
  composeRenderProps,
  type CellProps as RACCellProps
} from 'react-aria-components';
import { InputContext } from '#components/input';
import { composeClassName } from '#utils/render-props.ts';
import styles from './index.module.css';

export interface TableCellProps extends RACCellProps {
  /**
   * Logical alignment.
   * @default 'start'
   */
  align?: 'start' | 'center' | 'end';

  /**
   * Wrap content or truncate it to one line in a constrained column.
   * @default 'wrap'
   */
  overflow?: 'wrap' | 'truncate';

  /**
   * Use `editable` for inline Input controls. Use `detail` for expanded-row content. Mark the first detail cell
   * so row pinning skips that row.
   */
  variant?: 'editable' | 'detail';
}

interface EditableCellContentProps {
  children: ReactNode;
}

type InputValue = NonNullable<ContextType<typeof InputContext>>;
type SlottedInputValue = Extract<InputValue, { slots?: unknown }>;

function hasInputSlots(value: InputValue): value is SlottedInputValue {
  return 'slots' in value;
}

/** Adds inline styling to the editor slot while preserving inherited input props and refs. */
function EditableCellContent({ children }: EditableCellContentProps) {
  const inputContext = useContext(InputContext);
  const slots: NonNullable<SlottedInputValue['slots']> =
    inputContext && hasInputSlots(inputContext)
      ? { [DEFAULT_SLOT]: {}, ...(inputContext.slots ?? {}) }
      : { [DEFAULT_SLOT]: inputContext ?? {} };
  const editor = slots['inline-editor'] ?? slots[DEFAULT_SLOT];

  return (
    <RACProvider
      values={[
        [
          InputContext,
          {
            slots: {
              ...slots,
              'inline-editor': {
                ...editor,
                className: composeClassName(editor?.className, styles.inlineEditor)
              }
            }
          }
        ]
      ]}
    >
      {children}
    </RACProvider>
  );
}

/** Adds the expansion button's presentation to the slot supplied by the React Aria row. */
function TreeCellContent({ children, isExpanded }: { children: ReactNode; isExpanded: boolean }) {
  const context = useContext(RACButtonContext);
  if (!context || !('slots' in context) || !context.slots?.chevron) return children;

  const { chevron } = context.slots;
  const value = {
    slots: {
      ...context.slots,
      chevron: {
        ...chevron,
        className: composeClassName(chevron.className, styles.expandButton, isExpanded && styles.expanded)
      }
    }
  };
  return <RACButtonContext.Provider value={value}>{children}</RACButtonContext.Provider>;
}

/**
 * Displays a value or a control in a table row. Use `variant="editable"` with an
 * `Input` in the `inline-editor` slot to edit a value in place.
 *
 * @param props - {@link TableCellProps}
 *
 * @example
 * ```tsx
 * import { Input, TableCell } from '@godaddy/antares';
 *
 * <TableCell variant="editable">
 *   <Input slot="inline-editor" aria-label="Account name" defaultValue="Andrea" />
 * </TableCell>
 * ```
 */
export const TableCell = forwardRef<HTMLTableCellElement | HTMLDivElement, TableCellProps>(function TableCell(
  { align = 'start', overflow = 'wrap', variant, children, className, ...props },
  ref
) {
  return (
    <RACCell
      {...props}
      ref={ref}
      data-align={align}
      {...(variant === 'detail' && { 'data-detail': true })}
      className={composeClassName(className, variant === 'editable' ? styles.editable : undefined)}
    >
      {composeRenderProps(children, function renderCell(content, { isTreeColumn, hasChildItems, isExpanded }) {
        const cellContent = overflow === 'truncate' ? <span className={styles.truncate}>{content}</span> : content;
        const contentWithEditor =
          variant === 'editable' ? <EditableCellContent>{cellContent}</EditableCellContent> : cellContent;
        return isTreeColumn && hasChildItems ? (
          <TreeCellContent isExpanded={isExpanded}>{contentWithEditor}</TreeCellContent>
        ) : (
          contentWithEditor
        );
      })}
    </RACCell>
  );
});
