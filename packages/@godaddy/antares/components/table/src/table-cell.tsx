import { forwardRef, useContext, type ReactNode, type RefAttributes } from 'react';
import {
  Cell as RACCell,
  DEFAULT_SLOT,
  composeRenderProps,
  type CellProps as RACCellProps,
  type InputProps
} from 'react-aria-components';
import { InputContext } from '#components/input';
import { composeClassName } from '#utils/render-props.ts';
import styles from './table-cell.module.css';

export interface TableCellProps extends RACCellProps {
  /** Logical alignment. Editable values align at the start by default. */
  align?: 'start' | 'center' | 'end';

  /** Wrap content or truncate it to one line in a constrained column. Defaults to wrap. */
  overflow?: 'wrap' | 'truncate';

  /** Apply the editable treatment and style an Input with slot="inline-editor". */
  variant?: 'editable';
}

function EditableInputProvider({ children }: { children: ReactNode }) {
  const context = useContext(InputContext);
  interface SlotProps extends InputProps, RefAttributes<HTMLInputElement> {}
  const slots: Record<string | symbol, SlotProps> =
    context && 'slots' in context
      ? (context.slots ?? {})
      : { [DEFAULT_SLOT]: (context as SlotProps | undefined) ?? {} };
  const editor = slots['inline-editor'] ?? slots[DEFAULT_SLOT];
  return (
    <InputContext.Provider
      value={{
        slots: {
          ...slots,
          'inline-editor': { ...editor, className: composeClassName(editor?.className, styles.inlineEditor) }
        }
      }}
    >
      {children}
    </InputContext.Provider>
  );
}

/** A data cell that can hold text, composed controls or a rendered detail. */
export const TableCell = forwardRef<HTMLTableCellElement | HTMLDivElement, TableCellProps>(function TableCell(
  { align = 'start', overflow = 'wrap', variant, children, className, ...props },
  ref
) {
  return (
    <RACCell
      {...props}
      ref={ref}
      data-align={align}
      className={composeClassName(className, variant === 'editable' ? styles.editable : undefined)}
    >
      {composeRenderProps(children, function renderCell(content) {
        const body = overflow === 'truncate' ? <span className={styles.truncate}>{content}</span> : content;
        return variant === 'editable' ? <EditableInputProvider>{body}</EditableInputProvider> : body;
      })}
    </RACCell>
  );
});
