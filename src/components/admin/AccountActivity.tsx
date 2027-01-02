import { ACTIVITY_DAYS, describeActivity, type ActivityEntry } from "@/lib/accountActivity";

const when = (t: number) => new Date(t).toLocaleString("en-CA", { year: "numeric", month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });

/** Who did what on one family's account, newest first: the signed-in adult or staff member, the kind of device and the time. */
export function AccountActivity({ entries }: { entries: ActivityEntry[] }) {
  return (
    <div className="rounded-2xl border border-line bg-white p-5">
      <h3 className="text-xl font-bold">Account Activity</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Who was signed in, on which kind of device, and when (your time zone). It can&apos;t say who was holding the device, but removing a child and deleting the account are only in the Parent area, behind its PIN. The same four characters mean the same sign-in. Kept for {ACTIVITY_DAYS} days; nothing before January 2027 was recorded.
      </p>
      {entries.length === 0 ? (
        <p className="mt-2 font-read">Nothing recorded yet.</p>
      ) : (
        <ul aria-label="Account activity" tabIndex={0} className="mt-2 max-h-96 divide-y divide-line overflow-y-auto">
          {entries.map((e, i) => (
            <li key={`${e.at}:${i}`} className="py-2">
              <p className="font-semibold">{describeActivity(e)}</p>
              <p className="break-words font-read text-sm text-ink-soft">
                {when(e.at)} · {e.who ? `${e.who}${e.staff ? " (our staff)" : ""}` : e.session ? "an adult who has since left" : "nobody signed in"}
                {e.device ? ` · ${e.device}` : ""}
                {e.session ? (
                  <>
                    {" · sign-in "}
                    <span className="font-mono">{e.session}</span>
                  </>
                ) : null}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
