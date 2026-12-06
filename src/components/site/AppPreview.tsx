import { FRAMEWORKS } from "@/content/frameworks";
import { gradeLabel } from "./curriculum";
import { GrowingLevel } from "./GrowingLevel";
import { QuestionGallery } from "./QuestionGallery";

/**
 * Drawn preview of the kids' app and a parent report strip. Used on Home and About
 * so parents see kindness (hints) and report-card language before they try it.
 */
export function AppPreview({
  interactive = false,
  caption = "Kids get a gentle hint when they miss, and parents see the progress in their report.",
}: {
  caption?: string;
  interactive?: boolean;
}) {
  const framework = FRAMEWORKS[0];
  const levels = framework.scoringFor("3").levels;
  const rows = [
    { unit: "Multiplication facts", level: levels[2] },
    { unit: "Fractions", level: levels[1] },
    { unit: "Telling time", level: levels[3] },
  ];
  return (
    <figure className="relative mx-auto flex w-full max-w-md flex-col gap-3">
      <QuestionGallery interactive={interactive} />
      <div className="card p-4">
        <p className="text-sm font-bold text-ink-soft">Parent report · Math · Example</p>
        <p className="mt-1 font-read text-sm text-ink-soft">{framework.region} · {gradeLabel(framework, "3")} · Illustrative progress</p>
        <ul className="mt-2 flex flex-col gap-2">
          {rows.map((r, i) => (
            <li key={r.unit} className="flex flex-wrap items-center justify-between gap-2 font-read">
              <span>{r.unit}</span>
              <GrowingLevel steps={levels.slice(0, levels.indexOf(r.level) + 1).map(({ icon, label }) => ({ icon, label }))} delay={i * 200} />
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="text-center text-sm text-ink-soft">{caption}</figcaption>
    </figure>
  );
}
