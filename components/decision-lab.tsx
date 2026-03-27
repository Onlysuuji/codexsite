"use client";

import { useState } from "react";

import { CaseSelfCheck } from "@/lib/cases";

interface DecisionLabProps {
  selfCheck: CaseSelfCheck;
}

export function DecisionLab({ selfCheck }: DecisionLabProps) {
  const [selectedValue, setSelectedValue] = useState<string>(
    selfCheck.options[0]?.value ?? "",
  );

  const activeOption =
    selfCheck.options.find((option) => option.value === selectedValue) ??
    selfCheck.options[0];

  return (
    <section className="rounded-[32px] border border-emerald-100 bg-emerald-50 p-6 lg:p-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
          自分ならどうする？
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
          判断の練習
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-700">{selfCheck.question}</p>
        <p className="mt-3 text-sm leading-7 text-slate-600">
          これは売買推奨ではなく、判断軸を言語化するための練習 UI です。
        </p>
      </div>

      <div className="mt-7 grid gap-3 lg:grid-cols-3">
        {selfCheck.options.map((option) => {
          const isActive = option.value === activeOption.value;

          return (
            <label
              key={option.value}
              className={`cursor-pointer rounded-[24px] border px-4 py-4 transition ${
                isActive
                  ? "border-emerald-500 bg-white shadow-[0_16px_40px_-32px_rgba(5,150,105,0.55)]"
                  : "border-emerald-100 bg-white/70 hover:border-emerald-300"
              }`}
            >
              <input
                type="radio"
                name="decision-lab"
                value={option.value}
                checked={isActive}
                onChange={() => setSelectedValue(option.value)}
                className="sr-only"
              />
              <span className="block text-sm font-semibold text-slate-950">
                {option.label}
              </span>
            </label>
          );
        })}
      </div>

      {activeOption ? (
        <div className="mt-6 rounded-[24px] bg-white px-5 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            考えどころ
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-700">
            {activeOption.feedback}
          </p>
        </div>
      ) : null}
    </section>
  );
}
