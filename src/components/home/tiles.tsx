import { type Shape, toPath } from "@/lib/tiles";

/** Still drawing of a tile shape. Shown until, or instead of, the moving one. */
export function Tiles({ shape, className = "" }: { shape: Shape; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${shape.cols} ${shape.rows}`}
      className={`tiles ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d={toPath(shape)} />
    </svg>
  );
}
