import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";

export function BusinessDescription() {
  return (
    <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] px-4 py-3.5 sm:px-5 sm:py-4">
      <p className="text-sm leading-relaxed font-normal text-[#182B3D] sm:text-[15px]">
        {BUSINESS_PROFILE.description}
      </p>
    </div>
  );
}
