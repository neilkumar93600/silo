import { KeyRound } from "lucide-react";

// ponytail: illustration only. Every row is what the reset endpoint actually
// does: replaces the password hash and consumes the single-use token. Nothing else.
const OUTCOMES = [
  { item: "Sign-in password", state: "New", changed: true },
  { item: "Files and folders", state: "Unchanged" },
  { item: "Share links", state: "Unchanged" },
  { item: "This reset link", state: "Stops working", changed: true },
];

export function ShowcaseResetPassword() {
  return (
    <div className="flex w-full flex-col">
      <div className="glass-strong ml-auto w-full rounded-2xl p-6 xl:w-[92%] xl:p-7">
        <p className="font-mono text-xs text-[#bbbbbb]">After you save</p>
        <p className="mt-3 text-[1.75rem] font-bold leading-[1.05] tracking-[-0.03em] text-white">
          Your password changes. Your files don’t.
        </p>

        <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
          {OUTCOMES.map(({ item, state, changed }) => (
            <div key={item} className="flex items-center justify-between gap-4 py-3.5">
              <dt className="text-sm text-[#e5e7e6]">{item}</dt>
              <dd
                className={
                  changed
                    ? "badge-harvest shrink-0 px-2.5 py-0.5 font-mono text-xs"
                    : "shrink-0 font-mono text-xs text-[#bbbbbb]"
                }
              >
                {state}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Offset tip, layered over the panel edge */}
      <div className="glass-strong relative -mt-5 flex w-[80%] items-start gap-3 rounded-2xl p-5">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#a381ff]/30 bg-[#a381ff]/12">
          <KeyRound className="size-4 text-[#c9b6ff]" aria-hidden="true" />
        </span>
        <div>
          <p className="text-sm font-semibold text-[#e5e7e6]">At least 8 characters</p>
          <p className="mt-0.5 text-sm leading-[1.5] text-[#bbbbbb]">
            A short phrase you can remember beats a random string you can’t.
          </p>
        </div>
      </div>
    </div>
  );
}
