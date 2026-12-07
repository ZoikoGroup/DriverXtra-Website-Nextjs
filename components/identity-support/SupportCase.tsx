"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { Check, FileText, LogIn, LogOut, Paperclip, Plus, Send, ShieldCheck, Trash2, X } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { acceptedTypes, caseStages, maxBytes, problems, type CaseStage, type ProblemId } from "./data";

export const OPEN_CASE_EVENT = "identity-support:open-case";

const primaryBtn =
  "btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]";
const ghostBtn =
  "inline-flex h-10 items-center gap-2 rounded-full border border-slate-300 px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink";
const inputBase =
  "w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const errorText = "mt-1.5 animate-fade-up text-[12px] font-medium text-red-700";
const panel = "rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

const caseProblems = problems.filter((p) => p.kind !== "signin");

type Attachment = { name: string; size: number; type: string; url: string };
type Message = { from: "you" | "support"; text: string; file?: string };
type SupportCaseItem = { ref: string; problem: ProblemId; stage: CaseStage; messages: Message[] };

const formatSize = (n: number) => (n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);
const problemTitle = (id: ProblemId) => problems.find((p) => p.id === id)?.title ?? "";

const supportReplies: Record<Exclude<CaseStage, 0>, string> = {
  1: "Thanks — a reviewer has picked up your case. We'll message you here if we need anything.",
  2: "Could you upload a clearer photo of the front of your document? Please make sure all four corners are visible.",
  3: "Thanks, that's sorted. Your case is resolved — reply here within 14 days if anything still looks wrong.",
};

/** Sample private case area. Files stay in this browser tab (object URLs) and are discarded on sign-out. */
export default function SupportCase() {
  const [signedIn, setSignedIn] = useState(false);
  const [supportCase, setSupportCase] = useState<SupportCaseItem | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [preset, setPreset] = useState<ProblemId | null>(null);
  const urls = useRef<string[]>([]);

  const discardFiles = () => {
    urls.current.forEach((u) => URL.revokeObjectURL(u));
    urls.current = [];
  };

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<ProblemId>).detail;
      setSignedIn(true);
      setPreset(id);
      setFormOpen(true);
    };
    window.addEventListener(OPEN_CASE_EVENT, onOpen);
    return () => {
      window.removeEventListener(OPEN_CASE_EVENT, onOpen);
      discardFiles();
    };
  }, []);

  const signOut = () => {
    discardFiles();
    setSignedIn(false);
    setSupportCase(null);
    setFormOpen(false);
    setPreset(null);
  };

  if (!signedIn) {
    return (
      <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
        <Reveal delay={150}>
          <p className="text-[15px] text-ink">Sign in to see or open your identity support case.</p>
          <button type="button" onClick={() => setSignedIn(true)} className={`${primaryBtn} mt-4`}>
            <LogIn className="h-4 w-4" /> Sign in (demo)
          </button>
          <p className="mt-3 text-[12px] text-slate-500">The demo uses a sample account — you won&apos;t be asked for any details.</p>
        </Reveal>
        <Reveal direction="left" delay={200}>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/identity-support/your-case-laptop.webp"
              alt="An open laptop on a white desk next to a plant and a yellow mug"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </Reveal>
      </div>
    );
  }

  return (
    <div className="mt-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-ink">SA</span>
          <div>
            <p className="text-[14px] font-semibold">Sample account</p>
            <p className="text-[12px] text-slate-300">Identity status: not yet verified · demo data</p>
          </div>
        </div>
        <button
          type="button"
          onClick={signOut}
          className="inline-flex h-9 items-center gap-2 rounded-full border border-white/30 px-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-white"
        >
          <LogOut className="h-4 w-4" /> Sign out of demo
        </button>
      </div>

      {supportCase ? (
        <CaseView
          item={supportCase}
          onTrackFile={(u) => urls.current.push(u)}
          onUpdate={setSupportCase}
          onClose={() => {
            discardFiles();
            setSupportCase(null);
          }}
        />
      ) : formOpen ? (
        <NewCaseForm
          key={preset ?? "none"}
          preset={preset}
          onTrackFile={(u) => urls.current.push(u)}
          onCancel={() => {
            discardFiles();
            setFormOpen(false);
            setPreset(null);
          }}
          onSubmit={(c) => {
            setSupportCase(c);
            setFormOpen(false);
          }}
        />
      ) : (
        <div className={`${panel} mt-5 flex flex-wrap items-center justify-between gap-4`}>
          <div>
            <p className="text-[15px] font-bold text-ink">You don&apos;t have an open identity support case</p>
            <p className="mt-1 text-[13px] text-slate-600">Only you and the support team can see a case.</p>
          </div>
          <button type="button" onClick={() => setFormOpen(true)} className={primaryBtn}>
            <Plus className="h-4 w-4" /> Open a case
          </button>
        </div>
      )}
    </div>
  );
}

function FilePicker({ file, onPick, onRemove, error }: { file: Attachment | null; onPick: (e: ChangeEvent<HTMLInputElement>) => void; onRemove: () => void; error?: string }) {
  return (
    <div>
      {file ? (
        <div className="flex animate-fade-up items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-2.5">
          {file.type.startsWith("image/") ? (
            // eslint-disable-next-line @next/next/no-img-element -- local object URL preview
            <img src={file.url} alt="" className="h-12 w-12 rounded object-cover" />
          ) : (
            <span className="grid h-12 w-12 place-items-center rounded bg-navy text-brand">
              <FileText className="h-5 w-5" />
            </span>
          )}
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-semibold text-ink">{file.name}</span>
            <span className="text-[11px] text-slate-500">{formatSize(file.size)} · stays in your browser</span>
          </span>
          <button type="button" onClick={onRemove} aria-label={`Remove ${file.name}`} className="grid h-8 w-8 place-items-center rounded-full text-slate-500 transition-colors hover:bg-white hover:text-red-600">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 px-4 py-4 text-[13px] font-semibold text-ink transition-all duration-300 hover:border-brand hover:bg-brand/5 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/50">
          <Paperclip className="h-4 w-4 text-gold" /> Attach a file (optional) — JPG, PNG or PDF, up to 10 MB
          <input type="file" accept={acceptedTypes.join(",")} onChange={onPick} className="sr-only" />
        </label>
      )}
      {error && (
        <p role="alert" className={errorText}>
          {error}
        </p>
      )}
    </div>
  );
}

function useAttachment(onTrackFile: (url: string) => void) {
  const [file, setFile] = useState<Attachment | null>(null);
  const [error, setError] = useState<string>();

  const pick = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    if (!acceptedTypes.includes(f.type)) return setError("That file type isn't accepted. Use JPG, PNG or PDF.");
    if (f.size > maxBytes) return setError("That file is over 10 MB. Try a smaller photo or scan.");
    const url = URL.createObjectURL(f);
    onTrackFile(url);
    setError(undefined);
    setFile({ name: f.name, size: f.size, type: f.type, url });
  };

  return { file, error, pick, remove: () => setFile(null) };
}

function NewCaseForm({
  preset,
  onTrackFile,
  onCancel,
  onSubmit,
}: {
  preset: ProblemId | null;
  onTrackFile: (url: string) => void;
  onCancel: () => void;
  onSubmit: (c: SupportCaseItem) => void;
}) {
  const [problem, setProblem] = useState<ProblemId | "">(preset && preset !== "sign-in" ? preset : "");
  const [details, setDetails] = useState("");
  const [ack, setAck] = useState(false);
  const [tried, setTried] = useState(false);
  const attachment = useAttachment(onTrackFile);

  const errors = {
    problem: !problem ? "Choose what the problem is." : undefined,
    details: details.trim().length < 20 ? "Tell us a bit more — at least 20 characters." : undefined,
    ack: !ack ? "Please confirm you understand this before continuing." : undefined,
  };
  const valid = !errors.problem && !errors.details && !errors.ack;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!valid || !problem) return;
    onSubmit({
      ref: `IDS-${Math.floor(10000 + Math.random() * 90000)}`,
      problem,
      stage: 0,
      messages: [{ from: "you", text: details.trim(), file: attachment.file?.name }],
    });
  };

  return (
    <form onSubmit={submit} noValidate className={`${panel} mt-5 max-w-3xl animate-fade-up`}>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-[16px] font-bold text-ink">Open an identity support case</h3>
        <button type="button" onClick={onCancel} aria-label="Cancel" className="grid h-8 w-8 place-items-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-ink">
          <X className="h-4 w-4" />
        </button>
      </div>

      <label htmlFor="is-problem" className="mt-4 block text-[12px] font-semibold text-ink">
        What&apos;s the problem?
      </label>
      <select
        id="is-problem"
        value={problem}
        onChange={(e) => setProblem(e.target.value as ProblemId)}
        aria-invalid={tried && !!errors.problem}
        className={`${inputBase} mt-1.5 h-11 ${tried && errors.problem ? "border-red-500" : "border-slate-300"}`}
      >
        <option value="">Choose one</option>
        {caseProblems.map((p) => (
          <option key={p.id} value={p.id}>
            {p.title}
          </option>
        ))}
      </select>
      {tried && errors.problem && <p className={errorText}>{errors.problem}</p>}

      <label htmlFor="is-details" className="mt-4 block text-[12px] font-semibold text-ink">
        What happened?
      </label>
      <textarea
        id="is-details"
        rows={4}
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        aria-invalid={tried && !!errors.details}
        placeholder="For example: my check has said “in review” since Monday."
        className={`${inputBase} mt-1.5 resize-y py-2.5 ${tried && errors.details ? "border-red-500" : "border-slate-300"}`}
      />
      <p className="mt-1 text-[11px] text-slate-500">Don&apos;t type document numbers here. {details.trim().length}/20 characters minimum</p>
      {tried && errors.details && <p className={errorText}>{errors.details}</p>}

      <div className="mt-4">
        <FilePicker file={attachment.file} onPick={attachment.pick} onRemove={attachment.remove} error={attachment.error} />
      </div>

      <label className="mt-4 flex cursor-pointer gap-2.5 text-[13px] text-ink">
        <input type="checkbox" checked={ack} onChange={(e) => setAck(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#e8ac00]" />
        I understand identity support can&apos;t restore account access or reset my password.
      </label>
      {tried && errors.ack && <p className={errorText}>{errors.ack}</p>}

      <button type="submit" className={`${primaryBtn} mt-5 w-full`}>
        Submit case (demo)
      </button>
      <p className="mt-2 text-center text-[11px] text-slate-500">Nothing is sent — this is a prototype.</p>
    </form>
  );
}

function CaseView({
  item,
  onTrackFile,
  onUpdate,
  onClose,
}: {
  item: SupportCaseItem;
  onTrackFile: (url: string) => void;
  onUpdate: (c: SupportCaseItem) => void;
  onClose: () => void;
}) {
  const [reply, setReply] = useState("");
  const [replyError, setReplyError] = useState<string>();
  const attachment = useAttachment(onTrackFile);
  const resolved = item.stage === 3;

  const advance = () => {
    if (resolved) return;
    const next = (item.stage + 1) as Exclude<CaseStage, 0>;
    onUpdate({ ...item, stage: next, messages: [...item.messages, { from: "support", text: supportReplies[next] }] });
  };

  const send = (e: FormEvent) => {
    e.preventDefault();
    if (!reply.trim() && !attachment.file) return setReplyError("Write a message or attach a file.");
    setReplyError(undefined);
    onUpdate({
      ...item,
      stage: item.stage === 2 ? 1 : item.stage,
      messages: [...item.messages, { from: "you", text: reply.trim(), file: attachment.file?.name }],
    });
    setReply("");
    attachment.remove();
  };

  return (
    <div className="mt-5 grid animate-fade-up gap-5 lg:grid-cols-[1fr_1.3fr]">
      <section className={panel} aria-labelledby="is-case-title">
        <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Case {item.ref}</p>
        <h3 id="is-case-title" className="mt-1 text-[15px] font-bold text-ink">
          {problemTitle(item.problem)}
        </h3>
        <ol className="mt-4 space-y-3">
          {caseStages.map((s, i) => {
            const done = i < item.stage || resolved;
            const current = i === item.stage && !resolved;
            return (
              <li key={s} className="flex items-center gap-3 text-[13px]">
                <span
                  className={`grid h-7 w-7 shrink-0 place-items-center rounded-full border text-[11px] font-bold transition-all duration-500 ${
                    done ? "border-emerald-600 bg-emerald-600 text-white" : current ? "border-brand bg-brand text-ink ring-4 ring-brand/20" : "border-slate-300 text-slate-400"
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5 animate-pop" strokeWidth={3} /> : i + 1}
                </span>
                <span className={done || current ? "font-semibold text-ink" : "text-slate-500"}>{s}</span>
              </li>
            );
          })}
        </ol>
        <div className="mt-5 flex flex-wrap gap-2">
          {!resolved && (
            <button type="button" onClick={advance} className={ghostBtn}>
              <ShieldCheck className="h-4 w-4 text-gold" /> Simulate a support update
            </button>
          )}
          <button type="button" onClick={onClose} className={`${ghostBtn} hover:border-red-500 hover:text-red-700`}>
            {resolved ? "Close case" : "Withdraw case"}
          </button>
        </div>
        <p className="mt-3 text-[11px] text-slate-500">Files you attach are discarded when the case closes or you sign out.</p>
      </section>

      <section className={`${panel} flex flex-col`} aria-labelledby="is-messages">
        <h3 id="is-messages" className="text-[15px] font-bold text-ink">
          Messages
        </h3>
        <ul className="mt-3 max-h-80 flex-1 space-y-3 overflow-y-auto pr-1">
          {item.messages.map((m, i) => (
            <li key={i} className={`flex animate-fade-up ${m.from === "you" ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${m.from === "you" ? "rounded-br-sm bg-navy text-white" : "rounded-bl-sm bg-slate-100 text-ink"}`}>
                <p className={`text-[10px] font-bold tracking-wide uppercase ${m.from === "you" ? "text-brand" : "text-slate-500"}`}>{m.from === "you" ? "You" : "Identity support"}</p>
                {m.text && <p className="mt-0.5 whitespace-pre-line">{m.text}</p>}
                {m.file && (
                  <p className="mt-1 flex items-center gap-1.5 text-[12px] opacity-80">
                    <Paperclip className="h-3 w-3" /> {m.file}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        {resolved ? (
          <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-[13px] font-semibold text-emerald-800">This case is resolved.</p>
        ) : (
          <form onSubmit={send} noValidate className="mt-4 space-y-2">
            <label htmlFor="is-reply" className="sr-only">
              Reply
            </label>
            <textarea
              id="is-reply"
              rows={2}
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              placeholder="Write a reply"
              className={`${inputBase} resize-y border-slate-300 py-2.5`}
            />
            <FilePicker file={attachment.file} onPick={attachment.pick} onRemove={attachment.remove} error={attachment.error} />
            {replyError && <p className={errorText}>{replyError}</p>}
            <button type="submit" className={primaryBtn}>
              <Send className="h-4 w-4" /> Send (demo)
            </button>
          </form>
        )}
      </section>
    </div>
  );
}
