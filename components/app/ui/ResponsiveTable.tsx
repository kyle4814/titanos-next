import type { ReactNode } from "react";
import s from "./ui.module.css";

export interface Column<T> {
  key: string;
  header: string;
  /** Right-aligned tabular figures. */
  numeric?: boolean;
  render: (row: T) => ReactNode;
}

interface TableWrapProps {
  label: string;
  children: ReactNode;
}

/** Scroll box for a table: focusable so it scrolls with a keyboard. */
export function TableWrap({ label, children }: TableWrapProps) {
  return <div className={s.tablewrap} tabIndex={0} role="region" aria-label={label}>{children}</div>;
}

interface ResponsiveTableProps<T> {
  /** Accessible name, also the caption. */
  caption: string;
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
}

/** Real table from 760px. On a phone, more than three columns stack as cards using data-label. */
export function ResponsiveTable<T>({ caption, columns, rows, rowKey }: ResponsiveTableProps<T>) {
  const stack = columns.length > 3;
  return (
    <TableWrap label={caption}>
      <table className={`${s.table}${stack ? " " + s.stack : ""}`}>
        <caption>{caption}</caption>
        <thead>
          <tr>{columns.map((c) => <th key={c.key} scope="col" className={c.numeric ? s.num : undefined}>{c.header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={rowKey(r)}>
              {columns.map((c) => <td key={c.key} data-label={c.header} className={c.numeric ? s.num : undefined}>{c.render(r)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </TableWrap>
  );
}
