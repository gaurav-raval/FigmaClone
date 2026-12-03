"use client";

export default function SliderField({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  formatTick = (v) => String(v),
}) {
  const mid = (min + max) / 2;

  return (
    <div className="mb-7">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[18px] text-[#4a3728]">{label}</p>
        <div className="w-[86px] rounded-full bg-[#f3ece3] py-2 text-center text-[13px] text-[#4a3728]">
          {value}
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-4"
      />

      <div className="mt-2 flex justify-between text-[11px] text-[#9b8a7a]">
        <span>{formatTick(min)}</span>
        <span>{formatTick(mid)}</span>
        <span>{formatTick(max)}</span>
      </div>
    </div>
  );
}
