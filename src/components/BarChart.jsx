import { inr } from "@/lib/fd";

export default function BarChart({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const step = Math.max(1000, Math.ceil(max / 4 / 1000) * 1000);
  const top = step * 4;
  const ticks = [4, 3, 2, 1, 0].map((i) => i * step);

  return (
    <div className="rounded-xl bg-white p-4">
      <div className="mb-3 flex gap-4 text-[10px] text-[#6b5a4a]">
        <span className="flex items-center gap-1">
          <i className="h-2 w-2 bg-[#5a4231]" /> Selected Year
        </span>
        <span className="flex items-center gap-1">
          <i className="h-2 w-2 bg-[#e6ccb2]" /> Other Years
        </span>
      </div>

      <div className="flex gap-2">
        <div className="flex h-[140px] flex-col justify-between text-[9px] text-[#9b8a7a]">
          {ticks.map((t) => (
            <span key={t}>{inr(t)}</span>
          ))}
        </div>

        <div className="flex flex-1 gap-2 border-l border-[#efe4d8] pl-2">
          {data.map((d, i) => (
            <div key={d.year} className="flex flex-1 flex-col">
              <div className="flex h-[140px] items-end">
                <div
                  className={`w-full rounded-t-[3px] ${
                    i === data.length - 1 ? "bg-[#ddbd9c]" : "bg-[#eed9c3]"
                  }`}
                  style={{ height: `${(d.value / top) * 100}%` }}
                />
              </div>
              <span className="mt-2 text-center text-[9px] text-[#9b8a7a]">{d.year}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
