import { ArrowUpRight } from "lucide-react";
import BarChart from "./BarChart";
import { inr } from "@/lib/fd";

export default function ResultPanel({ maturity, interest, chart }) {
  return (
    <div className="bg-[#c9a98c] p-6 lg:w-[45%]">
      <div className="mb-5 grid grid-cols-2 gap-4">
        <div>
          <p className="text-[12px] text-[#5a4231]">Maturity Amount</p>
          <p className="mt-1 text-[26px] font-bold text-[#43301f]">{inr(maturity)}</p>
        </div>
        <div>
          <p className="text-[12px] text-[#5a4231]">Interest Earned</p>
          <p className="mt-1 text-[26px] font-bold text-[#43301f]">{inr(interest)}</p>
        </div>
      </div>

      <BarChart data={chart} />

      <hr className="my-5 border-[#d6b795]" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative overflow-hidden rounded-xl bg-[#5a4231] p-4 pt-7 text-white">
          <span className="absolute left-0 top-0 bg-[#e8911c] px-2 py-[2px] text-[9px]">
            Personalised
          </span>
          <ArrowUpRight className="absolute right-3 top-6 h-5 w-5 rounded-full bg-[#6f5340] p-1" />
          <p className="pr-8 text-[18px] leading-[26px]">
            Check Suitable Products For Your Investment
          </p>
          <p className="mt-2 text-[10px] text-[#d8c6b6]">Exclusively For You</p>
        </div>

        <div className="relative overflow-hidden rounded-xl bg-[#5a4231] p-4 pt-7 text-white">
          <ArrowUpRight className="absolute right-3 top-6 h-5 w-5 rounded-full bg-[#6f5340] p-1" />
          <p className="pr-8 text-[18px] leading-[26px]">Need Help Finding Right Product?</p>
          <p className="mt-6 text-[10px] text-[#d8c6b6]">Get Guidance From Wealth Manager</p>
        </div>
      </div>
    </div>
  );
}
