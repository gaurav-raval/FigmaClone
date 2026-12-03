"use client";

import { useState } from "react";
import SliderField from "./SliderField";
import ResultPanel from "./ResultPanel";
import {
  PAYOUTS,
  maturityAmount,
  interestEarned,
  yearlySeries,
  cumulativeRate,
} from "@/lib/fd";

export default function CalculatorForm() {
  const [amount, setAmount] = useState(100000);
  const [rate, setRate] = useState(7);
  const [years, setYears] = useState(5);
  const [payout, setPayout] = useState("Quarterly");

  const [result, setResult] = useState({
    maturity: maturityAmount(100000, 7, 5, "Quarterly"),
    interest: interestEarned(100000, 7, 5, "Quarterly"),
    chart: yearlySeries(100000, 7, 5, "Quarterly"),
  });

  const calculate = () =>
    setResult({
      maturity: maturityAmount(amount, rate, years, payout),
      interest: interestEarned(amount, rate, years, payout),
      chart: yearlySeries(amount, rate, years, payout),
    });

  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col overflow-hidden bg-white shadow-sm lg:flex-row">
      <div className="p-8 lg:w-[55%]">
        <h1 className="text-[26px] text-[#5a4231]">FD Calculator</h1>
        <p className="mt-1 mb-8 text-[13px] text-[#8a8a8a]">
          Estimates how much your fixed deposit investment will grow over time.
        </p>

        <SliderField
          label="Deposit Amount (₹)"
          value={amount}
          min={10000}
          max={5000000}
          step={5000}
          onChange={setAmount}
        />

        <SliderField
          label="Rate Of Return (%)"
          value={rate}
          min={5}
          max={30}
          step={0.5}
          onChange={setRate}
          formatTick={(v) => `${v}%`}
        />

        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[18px] text-[#4a3728]">Interest Payout</p>
            <p className="mt-1 text-[10px] text-[#9b8a7a]">
              Cumulative Rate Of Return is{" "}
              {cumulativeRate(amount, rate, years, payout).toFixed(2)}%
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PAYOUTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPayout(p)}
                className={`rounded-full px-4 py-2 text-[12px] ${
                  payout === p ? "bg-[#c9a98c] text-white" : "bg-[#f3ece3] text-[#6b5a4a]"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <SliderField
          label="Time Period (Years)"
          value={years}
          min={1}
          max={50}
          onChange={setYears}
        />

        <button
          type="button"
          onClick={calculate}
          className="mt-2 rounded-full bg-[#c9a98c] px-9 py-3 text-[13px] text-white"
        >
          Calculate
        </button>
      </div>

      <ResultPanel
        maturity={result.maturity}
        interest={result.interest}
        chart={result.chart}
      />
    </div>
  );
}
