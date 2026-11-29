import { cn } from "@/lib/utils";

type Props = {
  /** Vertical line positions, % of the content width (inside the page container). */
  verticals?: number[];
  /** Horizontal line positions (any CSS length, e.g. "18%"). Lines run edge to edge. */
  horizontals?: string[];
  marks?: boolean;
  className?: string;
};

export function BlueprintGrid({
  verticals = [0, 41.5, 100],
  horizontals = ["16%", "78%"],
  marks = true,
  className,
}: Props) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {horizontals.map((top) => (
        <span key={top} className="dash-h absolute inset-x-0" style={{ top }} />
      ))}
      <div className="container-x relative h-full">
        <div className="relative h-full">
          {verticals.map((left) => (
            <span
              key={left}
              className="dash-v absolute inset-y-0"
              style={{ left: `calc(${left}% - 0.5px)` }}
            />
          ))}
          {marks &&
            horizontals.flatMap((top) =>
              verticals.map((left) => (
                <span
                  key={`${top}-${left}`}
                  className="reg-mark absolute"
                  style={{ top, left: `${left}%` }}
                />
              )),
            )}
        </div>
      </div>
    </div>
  );
}
