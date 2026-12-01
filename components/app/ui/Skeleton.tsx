import s from "./ui.module.css";

interface SkeletonProps {
  /** Number of stand-in cards (a list loads as 3). */
  count?: number;
  /** Match the height of the card it stands in for so the page does not jump. */
  height?: number;
}

export function Skeleton({ count = 1, height }: SkeletonProps) {
  const blocks = Array.from({ length: count }, (_, i) => <div key={i} className={s.skel} style={height ? { minHeight: height } : undefined} />);
  return (
    <div className={s.skelList} role="status">
      <span className={s.sr}>Loading</span>
      {blocks}
    </div>
  );
}
