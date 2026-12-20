// The "ticket stub" rating badge from the design.
export default function RatingStub({ value, floating = false, large = false, className = "" }) {
  return (
    <span
      className={`${floating ? "absolute right-3 top-3" : "inline-block"} rounded-md border-l-2 border-dashed border-[#9A95B5] bg-white font-bold text-[#1B1730] ${
        large ? "py-2 pl-3.5 pr-3 text-xl" : "py-[5px] pl-[11px] pr-[9px] text-[13px]"
      } ${className}`}
    >
      <span aria-hidden="true">★ </span>
      {value ? value.toFixed(1) : "NR"}
      <span className="sr-only"> out of 10</span>
    </span>
  );
}
