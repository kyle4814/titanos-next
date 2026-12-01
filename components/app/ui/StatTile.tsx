import type { ReactNode } from "react";
import s from "./ui.module.css";

interface StatTileProps {
  label: string;
  /** null or undefined means the source is missing: shows "Unknown", never 0. */
  value: string | number | null | undefined;
  sub?: ReactNode;
  pill?: ReactNode;
  /** Shows a MODELLED caption beside the value. */
  modelled?: boolean;
  /** Business Level segment bar: filled segments out of 10. */
  level?: number;
  wide?: boolean;
}

export function StatTile({ label, value, sub, pill, modelled, level, wide }: StatTileProps) {
  const unknown = value === null || value === undefined || value === "";
  return (
    <div className={`${s.tile}${wide ? " " + s.tileWide : ""}`}>
      <div className={s.cardHead}>
        <span className={s.tileLabel}>{label}</span>
        {pill}
      </div>
      <div className={`${s.tileValue}${unknown ? " " + s.tileUnknown : ""}`}>{unknown ? "Unknown" : value}</div>
      {modelled ? <span className={s.tileCaption}>MODELLED</span> : null}
      {typeof level === "number" ? (
        <div className={s.segs} role="img" aria-label={`Level ${level} of 10`}>
          {Array.from({ length: 10 }, (_, i) => <span key={i} className={`${s.seg}${i < level ? " " + s.segOn : ""}`} />)}
        </div>
      ) : null}
      {sub ? <p className={s.tileSub}>{sub}</p> : null}
    </div>
  );
}
