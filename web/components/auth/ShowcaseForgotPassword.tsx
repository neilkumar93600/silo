import { Clock, FolderCheck, Link2, Mail } from "lucide-react";

// ponytail: illustration only, no live data. Facts mirror the real reset
// email (api/src/lib/mail-templates.ts): single-use link, 1 hour expiry.
const FACTS = [
  { icon: Link2, title: "Works once", body: "The link stops working after you set a new password." },
  { icon: Clock, title: "Expires in 1 hour", body: "If it runs out, request a fresh one." },
  { icon: FolderCheck, title: "Files stay put", body: "Your files, folders and share links don’t change." },
];

export function ShowcaseForgotPassword() {
  return (
    <div className="flex w-full flex-col">
      {/* The email that lands in the inbox */}
      <div className="glass-strong w-full rounded-2xl p-6 xl:w-[92%] xl:p-7">
        <div className="flex items-center gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#a381ff]/30 bg-[#a381ff]/12">
            <Mail className="size-4 text-[#c9b6ff]" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[#e5e7e6]">Silo</p>
            <p className="font-mono text-xs text-[#bbbbbb]">To: your inbox</p>
          </div>
        </div>

        <p className="mt-6 text-[1.75rem] font-bold leading-[1.05] tracking-[-0.03em] text-white">
          Reset your Silo password
        </p>
        <p className="mt-3 max-w-[42ch] text-base leading-[1.55] text-[#bbbbbb]">
          Here is your link to choose a new password. If you didn’t ask for it, ignore this email.
        </p>

        <div className="mt-6 flex items-center gap-2.5 rounded-full border border-white/10 bg-black/30 px-4 py-2.5">
          <span className="size-1.5 shrink-0 rounded-full bg-[#a381ff]" aria-hidden="true" />
          <span className="truncate font-mono text-xs text-[#e5e7e6]">/reset-password?token=••••••</span>
        </div>
      </div>

      {/* What the link does. Offset so the two panels read as layered frost, not a grid */}
      <ul className="glass-strong relative -mt-5 ml-auto w-[84%] divide-y divide-white/10 rounded-2xl px-5">
        {FACTS.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex items-start gap-3 py-4">
            <Icon className="mt-0.5 size-4 shrink-0 text-[#c9b6ff]" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-[#e5e7e6]">{title}</p>
              <p className="mt-0.5 text-sm leading-[1.5] text-[#bbbbbb]">{body}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
