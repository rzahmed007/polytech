import { LayoutList, Maximize2 } from "lucide-react";

export type CardViewMode = "standard" | "expanded";

interface BusinessCardViewToggleProps {
  mode: CardViewMode;
  onChange: (mode: CardViewMode) => void;
}

export function BusinessCardViewToggle({ mode, onChange }: BusinessCardViewToggleProps) {
  return (
    <div
      role="tablist"
      aria-label="Business card view mode"
      className="inline-flex w-full rounded-xl border border-[#DCE3EA] bg-[#EDF1F5] p-1 sm:w-auto"
    >
      <button
        type="button"
        role="tab"
        aria-selected={mode === "standard"}
        onClick={() => onChange("standard")}
        className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] sm:flex-initial sm:text-sm ${
          mode === "standard"
            ? "bg-[#102B4C] text-[#FFFFFF] shadow-sm"
            : "text-[#718096] hover:text-[#102B4C]"
        }`}
      >
        <LayoutList className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Standard View</span>
      </button>

      <button
        type="button"
        role="tab"
        aria-selected={mode === "expanded"}
        onClick={() => onChange("expanded")}
        className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] sm:flex-initial sm:text-sm ${
          mode === "expanded"
            ? "bg-[#102B4C] text-[#FFFFFF] shadow-sm"
            : "text-[#718096] hover:text-[#102B4C]"
        }`}
      >
        <Maximize2 className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Expanded View</span>
      </button>
    </div>
  );
}
