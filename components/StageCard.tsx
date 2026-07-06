import { Check, ChevronRight, Circle } from "lucide-react";
import type { StageStatus } from "@/types/project";

export function StageCard({ label, status }: { label: string; status: StageStatus }) {
  const isComplete = status === "completed";
  const isCurrent = status === "in_progress";

  return (
    <div
      className={`flex h-[38px] items-center justify-between rounded-[12px] border px-3 text-xs font-black transition ${
        isComplete
          ? "border-[#a9ded4] bg-[#cfeee6] text-[#5dbfb0]"
          : isCurrent
            ? "border-[#ffc94d] bg-[#fff7df] text-[#35170f]"
            : "border-transparent bg-transparent text-[#b7aaa5]"
      }`}
    >
      <span className="flex items-center gap-2">
        <span
          className={`grid h-4 w-4 place-items-center rounded-full border-2 ${
            isComplete
              ? "border-[#5dbfb0] bg-[#cfeee6] text-[#5dbfb0]"
              : isCurrent
                ? "border-[#ffad00] bg-white text-[#ffad00]"
                : "border-[#d8cfca] bg-white text-transparent"
          }`}
        >
          {isComplete ? <Check size={11} strokeWidth={3} /> : isCurrent ? <Circle size={8} fill="currentColor" /> : null}
        </span>
        {label}
      </span>
      {isCurrent && <ChevronRight size={14} className="text-[#ffad00]" strokeWidth={3} />}
    </div>
  );
}
