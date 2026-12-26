import type { TextSection as TextSectionData } from "@/types";

export function TextSection({ section }: { section: TextSectionData }) {
  return (
    <div className="grid grid-cols-7 gap-x-(--gap) gap-y-10">
      {section.title && <h2 className="col-span-7 text-title">{section.title}</h2>}
      <div
        className={
          section.credits
            ? "col-span-7 flex flex-col gap-4 md:col-span-3"
            : "col-span-7 flex flex-col gap-4 text-lead md:col-span-5 md:col-start-2"
        }
      >
        {section.text?.map((paragraph) => (
          <p key={paragraph} className="text-pretty">
            {paragraph}
          </p>
        ))}
      </div>
      {section.credits && (
        <dl className="label col-span-7 md:col-span-3 md:col-start-5" aria-label="Credits">
          {section.credits.map(({ role, name }) => (
            <div key={role} className="flex justify-between gap-6 border-t border-line py-2 last:border-b">
              <dt className="text-mute">{role}</dt>
              <dd className="text-right">{name}</dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}
