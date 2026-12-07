"use client";

import { useEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Download, LogIn, LogOut, Mail, Package, ShieldAlert, Wallet } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { hrefFor } from "@/lib/navigation";
import { deliveryIssues, returnReasons, sampleOrder, samplePayout, topics, type Source, type TopicId } from "./data";

export const OPEN_TOPIC_EVENT = "order-support:open-topic";

const primaryBtn =
  "btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-[0_8px_20px_-6px_rgba(232,172,0,0.7)]";
const ghostBtn =
  "inline-flex h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink";
const inputBase =
  "w-full rounded-lg border bg-white px-3 text-sm text-ink transition-colors hover:border-ink focus:ring-2 focus:ring-brand/40 focus:outline-none";
const labelCls = "block text-[12px] font-semibold text-ink";
const errorText = "mt-1.5 animate-fade-up text-[12px] font-medium text-red-700";
const panel = "rounded-2xl border border-slate-200 bg-white p-5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(15,23,42,0.3)]";

const sourceTone: Record<Source, string> = {
  "Payment provider": "bg-blue-50 text-blue-800",
  Seller: "bg-amber-50 text-amber-800",
  Carrier: "bg-slate-100 text-slate-700",
  DriverXtra: "bg-emerald-50 text-emerald-800",
  You: "bg-navy text-white",
};

type OrderEvent = { label: string; source: Source; when: string };
type Mode = "out" | "guest-form" | "in" | "guest";

const money = (n: number) => `£${n.toFixed(2)}`;
const makeRef = () => `CS-${Math.floor(10000 + Math.random() * 90000)}`;

/** Sample order help. A synthetic order — nothing is sent anywhere. */
export default function OrderHelp() {
  const [mode, setMode] = useState<Mode>("out");
  const [topic, setTopic] = useState<TopicId>("payment");
  const [events, setEvents] = useState<OrderEvent[]>(sampleOrder.events);
  const [refund, setRefund] = useState<"none" | "requested" | "confirmed">("none");
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      setTopic((e as CustomEvent<TopicId>).detail);
      setNotice(null);
      setMode((m) => (m === "out" || m === "guest-form" ? "in" : m));
    };
    window.addEventListener(OPEN_TOPIC_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_TOPIC_EVENT, onOpen);
  }, []);

  const addEvent = (label: string, source: Source) => setEvents((ev) => [...ev, { label, source, when: "Just now" }]);

  const reset = () => {
    setMode("out");
    setTopic("payment");
    setEvents(sampleOrder.events);
    setRefund("none");
    setNotice(null);
  };

  if (mode === "out" || mode === "guest-form") {
    return (
      <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
        <Reveal delay={150}>
          {mode === "out" ? (
            <>
              <p className="text-[15px] text-ink">Sign in to see your orders and get help.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => setMode("in")} className={primaryBtn}>
                  <LogIn className="h-4 w-4" /> Sign in (demo)
                </button>
                <button type="button" onClick={() => setMode("guest-form")} className={ghostBtn}>
                  Guest order claim
                </button>
              </div>
              <p className="mt-3 text-[12px] text-slate-500">The demo uses a synthetic order — you won&apos;t be asked for any real details.</p>
            </>
          ) : (
            <GuestClaim onCancel={() => setMode("out")} onOpen={() => setMode("guest")} />
          )}
        </Reveal>
        <Reveal direction="left" delay={200}>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/images/payment-order-support/order-help-laptop.webp"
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

  const downloadReceipt = () => {
    const lines = [
      "DriverXtra — order receipt (SAMPLE, not a real order)",
      "",
      `Order: ${sampleOrder.ref}`,
      `Placed: ${sampleOrder.placed}`,
      `Item: ${sampleOrder.item}`,
      `Seller: ${sampleOrder.seller}`,
      `Total: ${money(sampleOrder.total)}`,
      "",
      ...events.map((e) => `${e.when} — ${e.label} (confirmed by ${e.source})`),
    ];
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "driverxtra-sample-receipt.txt";
    a.click();
    URL.revokeObjectURL(url);
    setNotice("Sample receipt downloaded.");
  };

  return (
    <div className="mt-6 animate-fade-up">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-brand text-sm font-bold text-ink">{mode === "guest" ? <Mail className="h-4 w-4" /> : "SA"}</span>
          <div>
            <p className="text-[14px] font-semibold">{mode === "guest" ? "Guest order" : "Sample account"}</p>
            <p className="text-[12px] text-slate-300">{mode === "guest" ? "Opened from a secure email link · demo data" : "s•••@example.com · demo data"}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-9 items-center gap-2 rounded-full border border-white/30 px-4 text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:border-white"
        >
          <LogOut className="h-4 w-4" /> Leave demo
        </button>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.25fr]">
        <section className={panel} aria-labelledby="ord-title">
          <div className="flex items-start gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-navy text-brand">
              <Package className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold tracking-wide text-slate-500 uppercase">Order {sampleOrder.ref}</p>
              <h3 id="ord-title" className="text-[15px] font-bold text-ink">
                {sampleOrder.item}
              </h3>
              <p className="text-[12px] text-slate-600">
                {sampleOrder.seller} · {money(sampleOrder.total)}
              </p>
            </div>
          </div>
          <h4 className="mt-5 text-[12px] font-bold tracking-wide text-slate-500 uppercase">What&apos;s confirmed</h4>
          <ol className="mt-2 space-y-2.5">
            {events.map((e, i) => (
              <li key={`${e.label}-${i}`} className="flex animate-fade-up items-start gap-2.5 text-[13px]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span className="min-w-0 flex-1">
                  <span className="font-semibold text-ink">{e.label}</span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                    <span className={`rounded px-1.5 py-0.5 font-semibold ${sourceTone[e.source]}`}>{e.source}</span> {e.when}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className={panel} aria-labelledby="ord-help">
          <h3 id="ord-help" className="text-[15px] font-bold text-ink">
            Get help with this order
          </h3>
          <div role="tablist" aria-label="Help topic" className="mt-3 flex flex-wrap gap-1.5">
            {topics.map((t) => {
              const on = t.id === topic;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => {
                    setTopic(t.id);
                    setNotice(null);
                  }}
                  className={`h-8 rounded-full border px-3 text-[12px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
                    on ? (t.urgent ? "border-red-600 bg-red-600 text-white" : "border-navy bg-navy text-white") : t.urgent ? "border-red-200 text-red-800 hover:border-red-400" : "border-slate-300 text-ink hover:border-ink"
                  }`}
                >
                  {t.title}
                </button>
              );
            })}
          </div>

          <div key={topic} role="tabpanel" className="mt-4 animate-fade-up">
            {notice ? (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                <p className="flex items-center gap-2 text-[14px] font-bold text-emerald-800">
                  <CheckCircle2 className="h-5 w-5 animate-pop" /> {notice}
                </p>
                <button type="button" onClick={() => setNotice(null)} className="mt-2 text-[12px] font-semibold text-emerald-800 underline underline-offset-2 hover:text-gold">
                  Back
                </button>
              </div>
            ) : topic === "payment" ? (
              <ReportForm
                label="What's happening with the payment?"
                options={["It says pending", "It failed but I was charged", "I was charged twice"]}
                note="Don't pay again while we check — it can create a duplicate charge."
                onSubmit={(o) => {
                  const ref = makeRef();
                  addEvent(`Payment case ${ref} opened — “${o}”`, "You");
                  setNotice(`Case ${ref} opened. We'll compare it with the payment provider's records.`);
                }}
              />
            ) : topic === "refund" ? (
              <RefundStatus
                state={refund}
                onConfirm={() => {
                  setRefund("confirmed");
                  addEvent(`Refund of ${money(sampleOrder.total)} confirmed`, "Payment provider");
                }}
                onReturn={() => setTopic("return")}
              />
            ) : topic === "delivery" ? (
              <ReportForm
                label="What went wrong?"
                options={deliveryIssues}
                withDetails
                note="Keep the packaging and take photos before anything else."
                onSubmit={(o) => {
                  const ref = makeRef();
                  addEvent(`Delivery problem reported — “${o}”`, "You");
                  setNotice(`Case ${ref} opened. The seller has been asked to respond within 2 working days.`);
                }}
              />
            ) : topic === "return" ? (
              refund !== "none" ? (
                <p className="rounded-xl bg-slate-50 p-4 text-[13px] text-ink">A return has already been started for this order. Check “Where&apos;s my refund?” for its status.</p>
              ) : (
                <ReturnForm
                  onSubmit={(reason) => {
                    addEvent(`Return started — “${reason}”`, "You");
                    addEvent("Return accepted, refund requested", "Seller");
                    setRefund("requested");
                    setNotice("Return started. Post the item within 7 days and keep proof of postage.");
                  }}
                />
              )
            ) : topic === "receipt" ? (
              <div>
                <p className="text-[13px] leading-relaxed text-slate-600">Your receipt lists the item, the total and each confirmation with who made it and when.</p>
                <button type="button" onClick={downloadReceipt} className={`${primaryBtn} mt-4`}>
                  <Download className="h-4 w-4" /> Download sample receipt
                </button>
              </div>
            ) : topic === "payout" ? (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="flex items-center gap-2 text-[13px] font-bold text-ink">
                  <Wallet className="h-4 w-4 text-gold" /> Seller view — sale {samplePayout.sale}
                </p>
                <dl className="mt-3 grid grid-cols-[90px_1fr] gap-y-1.5 text-[13px]">
                  <dt className="text-slate-500">Amount</dt>
                  <dd className="font-semibold text-ink">{money(samplePayout.amount)}</dd>
                  <dt className="text-slate-500">Status</dt>
                  <dd>
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[12px] font-semibold text-blue-800">{samplePayout.status}</span> for {samplePayout.when}
                  </dd>
                  <dt className="text-slate-500">Sent by</dt>
                  <dd className="text-ink">Payment provider</dd>
                </dl>
                <p className="mt-3 text-[12px] text-slate-500">{samplePayout.note}</p>
              </div>
            ) : (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4">
                <p className="flex items-center gap-2 text-[14px] font-bold text-red-800">
                  <ShieldAlert className="h-5 w-5" /> Don&apos;t pay outside DriverXtra
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-red-900">
                  Payments made outside DriverXtra aren&apos;t covered by our order records. We&apos;ll never ask for card details, codes or a bank transfer by message.
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link href={hrefFor("Report Fraud")} className={primaryBtn}>
                    Report Fraud
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      addEvent("Suspicious payment request reported", "You");
                      setNotice("Thanks — the messages have been flagged for review.");
                    }}
                    className={ghostBtn}
                  >
                    Flag messages on this order
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function GuestClaim({ onCancel, onOpen }: { onCancel: () => void; onOpen: () => void }) {
  const [ref, setRef] = useState("");
  const [email, setEmail] = useState("");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);

  const refError = !/^DX-?\d{4,}$/i.test(ref.trim()) ? "Enter the order reference from your confirmation email, like DX-43107." : undefined;
  const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? "Enter the email you used at checkout." : undefined;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!refError && !emailError) setSent(true);
  };

  if (sent) {
    return (
      <div className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-5">
        <p className="flex items-center gap-2 text-[15px] font-bold text-ink">
          <Mail className="h-5 w-5 text-gold" /> Check your email
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-slate-600">If those details match an order, we&apos;ve sent a secure link to that email. It expires in 30 minutes.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={onOpen} className={primaryBtn}>
            Open the link (demo)
          </button>
          <button type="button" onClick={onCancel} className={ghostBtn}>
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="animate-fade-up rounded-2xl border border-slate-200 bg-white p-5">
      <h3 className="text-[15px] font-bold text-ink">Guest order claim</h3>
      <label htmlFor="g-ref" className={`${labelCls} mt-4`}>
        Order reference
      </label>
      <input
        id="g-ref"
        value={ref}
        onChange={(e) => setRef(e.target.value)}
        placeholder="DX-43107"
        aria-invalid={tried && !!refError}
        className={`${inputBase} mt-1.5 h-11 ${tried && refError ? "border-red-500" : "border-slate-300"}`}
      />
      {tried && refError && <p className={errorText}>{refError}</p>}
      <label htmlFor="g-email" className={`${labelCls} mt-3`}>
        Checkout email
      </label>
      <input
        id="g-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-invalid={tried && !!emailError}
        className={`${inputBase} mt-1.5 h-11 ${tried && emailError ? "border-red-500" : "border-slate-300"}`}
      />
      {tried && emailError && <p className={errorText}>{emailError}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="submit" className={primaryBtn}>
          Send secure link (demo)
        </button>
        <button type="button" onClick={onCancel} className={ghostBtn}>
          Cancel
        </button>
      </div>
      <p className="mt-2 text-[11px] text-slate-500">Nothing is sent — this is a prototype.</p>
    </form>
  );
}

function ReportForm({ label, options, note, withDetails, onSubmit }: { label: string; options: string[]; note: string; withDetails?: boolean; onSubmit: (option: string) => void }) {
  const [option, setOption] = useState("");
  const [details, setDetails] = useState("");
  const [tried, setTried] = useState(false);
  const error = !option ? "Choose one." : withDetails && details.trim().length < 10 ? "Add a few words about what happened." : undefined;

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (!error) onSubmit(option);
      }}
    >
      <fieldset>
        <legend className={labelCls}>{label}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {options.map((o) => (
            <label
              key={o}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-[13px] transition-all duration-300 hover:border-ink has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/50 ${
                option === o ? "border-brand bg-brand/10 font-semibold text-ink" : "border-slate-300 text-ink"
              }`}
            >
              <input type="radio" name={label} checked={option === o} onChange={() => setOption(o)} className="accent-[#e8ac00]" />
              {o}
            </label>
          ))}
        </div>
      </fieldset>
      {withDetails && (
        <>
          <label htmlFor="rf-details" className={`${labelCls} mt-3`}>
            What happened?
          </label>
          <textarea id="rf-details" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} className={`${inputBase} mt-1.5 resize-y border-slate-300 py-2.5`} />
        </>
      )}
      {tried && error && <p className={errorText}>{error}</p>}
      <p className="mt-3 text-[12px] text-slate-500">{note}</p>
      <button type="submit" className={`${primaryBtn} mt-3`}>
        Open a case (demo)
      </button>
    </form>
  );
}

function RefundStatus({ state, onConfirm, onReturn }: { state: "none" | "requested" | "confirmed"; onConfirm: () => void; onReturn: () => void }) {
  if (state === "none") {
    return (
      <div>
        <p className="text-[13px] leading-relaxed text-slate-600">No refund has been requested or confirmed on this order.</p>
        <button type="button" onClick={onReturn} className={`${ghostBtn} mt-3`}>
          Start a return
        </button>
      </div>
    );
  }
  const steps = [
    { label: "Refund agreed by seller", done: true },
    { label: "Confirmed by payment provider", done: state === "confirmed" },
    { label: "Shows in your account — your bank decides when", done: false },
  ];
  return (
    <div>
      <ol className="space-y-2.5">
        {steps.map((s) => (
          <li key={s.label} className="flex items-center gap-2.5 text-[13px]">
            <span className={`grid h-6 w-6 place-items-center rounded-full border text-[11px] ${s.done ? "border-emerald-600 bg-emerald-600 text-white" : "border-slate-300 text-slate-400"}`}>
              {s.done ? <CheckCircle2 className="h-3.5 w-3.5 animate-pop" /> : "•"}
            </span>
            <span className={s.done ? "font-semibold text-ink" : "text-slate-500"}>{s.label}</span>
          </li>
        ))}
      </ol>
      {state === "requested" ? (
        <button type="button" onClick={onConfirm} className={`${ghostBtn} mt-4`}>
          Simulate payment provider confirmation
        </button>
      ) : (
        <p className="mt-4 text-[12px] text-slate-500">Most banks show refunds within 3–10 working days of confirmation.</p>
      )}
    </div>
  );
}

function ReturnForm({ onSubmit }: { onSubmit: (reason: string) => void }) {
  const [reason, setReason] = useState("");
  const [unused, setUnused] = useState(false);
  const [tried, setTried] = useState(false);
  const daysLeft = sampleOrder.returnWindowDays - sampleOrder.deliveredDaysAgo;
  const faultReason = reason === "Faulty" || reason === "Not as described";
  const error = !reason ? "Choose a reason." : !unused && !faultReason ? "Returns for this reason need the item unused and in its packaging." : undefined;

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (!error) onSubmit(reason);
      }}
    >
      <p className="rounded-lg bg-emerald-50 px-3 py-2 text-[13px] font-semibold text-emerald-800">
        Eligible — {daysLeft} days left in the seller&apos;s {sampleOrder.returnWindowDays}-day window
      </p>
      <label htmlFor="ret-reason" className={`${labelCls} mt-3`}>
        Reason
      </label>
      <select id="ret-reason" value={reason} onChange={(e) => setReason(e.target.value)} className={`${inputBase} mt-1.5 h-11 border-slate-300`}>
        <option value="">Choose one</option>
        {returnReasons.map((r) => (
          <option key={r}>{r}</option>
        ))}
      </select>
      {faultReason && <p className="mt-2 animate-fade-up text-[12px] text-slate-600">Faulty or misdescribed items can be returned even if they&apos;ve been fitted. Keep any photos.</p>}
      <label className="mt-3 flex cursor-pointer gap-2.5 text-[13px] text-ink">
        <input type="checkbox" checked={unused} onChange={(e) => setUnused(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#e8ac00]" />
        The item is unused and in its original packaging
      </label>
      {tried && error && <p className={errorText}>{error}</p>}
      <button type="submit" className={`${primaryBtn} mt-4`}>
        Start return (demo)
      </button>
    </form>
  );
}
