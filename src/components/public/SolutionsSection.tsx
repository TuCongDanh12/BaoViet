import { CheckCircle2 } from "lucide-react";
import type { Solution } from "@/types/cms";
import { ImagePlaceholder } from "./ImagePlaceholder";

interface SolutionsSectionProps {
  solutions: Solution[];
  onSelectSolution: (solutionTitle: string) => void;
}

export function SolutionsSection({
  solutions,
  onSelectSolution,
}: SolutionsSectionProps) {
  return (
    <section id="giai-phap" className="bg-[#F4F7FA] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#005BAA] sm:text-sm">
            Giải pháp bảo hiểm nhân thọ
          </span>
          <h2 className="mt-1 text-2xl font-bold text-[#003366] sm:text-3xl">
            Thiết kế theo từng nhu cầu gia đình
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Chọn nhóm nhu cầu bạn đang quan tâm để nhận bảng minh họa quyền lợi phù hợp nhất.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => {
            const hasImage = Boolean(solution.image_url?.trim());
            return (
              <article
                key={solution.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                {hasImage ? (
                  <img
                    src={solution.image_url}
                    alt={solution.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <ImagePlaceholder
                    ratioLabel="4:3"
                    sizeHint="800×600px"
                    aspectClass="aspect-[4/3]"
                    className="rounded-none border-0 border-b"
                  />
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold leading-snug text-[#003366]">
                      {solution.title}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {(solution.highlights ?? []).map((item, index) => (
                        <li
                          key={`${solution.id}-hl-${index}`}
                          className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#005BAA]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectSolution(solution.title)}
                    className="mt-5 w-full rounded-xl bg-[#005BAA] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#004488]"
                  >
                    Tư vấn gói này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
