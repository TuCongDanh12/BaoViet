import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  ratioLabel: string;
  sizeHint: string;
  aspectClass?: string;
  className?: string;
}

export function ImagePlaceholder({
  ratioLabel,
  sizeHint,
  aspectClass = "aspect-[4/3]",
  className = "",
}: ImagePlaceholderProps) {
  return (
    <div
      className={`flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#005BAA]/25 bg-[#F4F7FA] p-4 text-center text-[#003366]/70 ${aspectClass} ${className}`}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#005BAA]/10 text-[#005BAA]">
        <ImageIcon className="h-5 w-5" />
      </div>
      <p className="text-sm font-semibold text-[#003366]">Khung ảnh ({ratioLabel})</p>
      <p className="text-xs text-slate-500">Gợi ý: {sizeHint}</p>
    </div>
  );
}
