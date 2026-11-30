type Props = {
  value: number;
  suffix?: string;
  className?: string;
};

/** Number that counts up when scrolled into view (deferred effect: data-fx="count"). Server-rendered final value. */
export function CountUp({ value, suffix = "", className }: Props) {
  const final = `${value}${suffix}`;
  return (
    <span data-fx="count" data-value={value} data-suffix={suffix} className={className}>
      <span className="sr-only">{final}</span>
      <span data-fx-count aria-hidden="true">
        {final}
      </span>
    </span>
  );
}
