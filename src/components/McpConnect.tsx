"use client";

import { useEffect, useState } from "react";
import { useFlag } from "@/lib/remoteFlags";

type Audience = "parent" | "teacher" | "admin";

interface TokenRow {
  id: string;
  createdAt: number;
  lastUsedAt: number | null;
  expiresAt: number;
  canWrite?: boolean;
}

const COPY: Record<Audience, { title: string; help: string; flag: "mcp-family" | "mcp-admin" }> = {
  parent: {
    title: "Assistant access",
    help: "Make a token so an assistant you choose can read the same practice reports you see. It cannot change settings or billing. These numbers are practice, not a report-card mark. Copy the token now; it is shown once.",
    flag: "mcp-family",
  },
  teacher: {
    title: "Assistant access",
    help: "Make a token so an assistant you choose can read your class results on the units you assigned. Join codes and student login codes are never included. Practice, not a report-card mark. Copy the token now; it is shown once.",
    flag: "mcp-family",
  },
  admin: {
    title: "Assistant Access",
    help: "Make a token for an assistant. Admin tokens never see children's answers or units, and they cannot refund, delete accounts or send email. Copy the token now; it is shown once.",
    flag: "mcp-admin",
  },
};

/** Connect an assistant with a hashed MCP token. Hidden while the matching flag is off. `writes` also offers a token that can make changes (admins only). */
export function McpConnect({ audience, compact, probe, writes }: { audience: Audience; compact?: boolean; probe?: boolean; writes?: boolean }) {
  const flagged = useFlag(COPY[audience].flag);
  const on = probe || flagged;
  const [ready, setReady] = useState(false);
  const [tokens, setTokens] = useState<TokenRow[]>([]);
  const [fresh, setFresh] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    const res = await fetch(`/api/mcp/tokens/?audience=${audience}`);
    if (!res.ok) {
      setReady(false);
      return;
    }
    const data = (await res.json()) as { tokens?: TokenRow[] };
    setTokens(data.tokens ?? []);
    setReady(true);
  }

  useEffect(() => {
    if (!on) return;
    let cancelled = false;
    void fetch(`/api/mcp/tokens/?audience=${audience}`)
      .then(async (res) => {
        if (cancelled) return;
        if (!res.ok) {
          setReady(false);
          return;
        }
        const data = (await res.json()) as { tokens?: TokenRow[] };
        if (cancelled) return;
        setTokens(data.tokens ?? []);
        setReady(true);
      })
      .catch(() => {
        if (!cancelled) setReady(false);
      });
    return () => {
      cancelled = true;
    };
  }, [on, audience]);

  if (!on || !ready) return null;
  const copy = COPY[audience];

  async function mint(canWrite = false) {
    setErr("");
    setBusy(true);
    try {
      const res = await fetch("/api/mcp/tokens/", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(canWrite ? { audience, canWrite } : { audience }) });
      const data = (await res.json()) as { token?: string; error?: string };
      if (!res.ok || !data.token) setErr(data.error ?? "Could not make a token.");
      else {
        setFresh(data.token);
        await load();
      }
    } catch {
      setErr("Could not make a token.");
    } finally {
      setBusy(false);
    }
  }

  async function stop(id: string) {
    setErr("");
    setBusy(true);
    try {
      const res = await fetch("/api/mcp/tokens/", { method: "DELETE", headers: { "content-type": "application/json" }, body: JSON.stringify({ audience, id }) });
      if (!res.ok) setErr("Could not stop that token.");
      else {
        setFresh("");
        await load();
      }
    } catch {
      setErr("Could not stop that token.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className={`rounded-2xl border border-line bg-white p-5${compact ? " mt-4" : ""}`}>
      <h2 className="mb-3 text-xl font-bold">{copy.title}</h2>
      <p className="mb-3 font-read text-ink-soft">{copy.help}</p>
      <p className="mb-3 text-sm text-ink-soft">
        MCP address: <code className="font-mono">/api/mcp/</code>
      </p>
      {fresh && (
        <p className="mb-3 break-all rounded-xl bg-paper p-3 font-mono text-sm" role="status">
          {fresh}
        </p>
      )}
      {err && (
        <p className="mb-3 text-nudge-dark" role="alert">
          {err}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="button" className="min-h-11 rounded-xl bg-ink px-4 font-bold text-white" disabled={busy} onClick={() => void mint()}>
          {writes ? "Make a Read-Only Token" : "Make a token"}
        </button>
        {writes && (
          <button type="button" className="min-h-11 rounded-xl border border-line px-4 font-bold" disabled={busy} onClick={() => void mint(true)}>
            Make a Token That Can Make Changes
          </button>
        )}
      </div>
      {writes && (
        <p className="mt-2 text-sm text-ink-soft">
          A token that can make changes can also clear question reports and snooze or dismiss to-do items. Each change is in the Log under your email.
        </p>
      )}
      {tokens.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {tokens.map((t) => (
            <li key={t.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-paper px-3 py-2">
              <span className="text-sm">
                {`Token ending ${t.id.slice(-4)}${writes ? (t.canWrite ? ", can make changes" : ", read-only") : ""}, expires ${new Date(t.expiresAt).toLocaleDateString()}`}
              </span>
              <button type="button" className="min-h-11 rounded-xl px-3 font-semibold underline" disabled={busy} onClick={() => void stop(t.id)}>
                Stop
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
