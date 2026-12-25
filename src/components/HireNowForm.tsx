import { money } from "../lib/money";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Check } from "lucide-react";
import { trackBuildHireEvent } from "../lib/analytics";
import { equipmentData } from "./BookingCalculator";
import { CALL_BACK, isAustralianMobile, newEventId, outsidePhoneHours, SEND_FAILED, sendLead } from "../lib/sendLead";

const NOT_SURE = "Not sure yet";

type AnswerKey = "who" | "machine" | "length" | "attachment";

const QUESTIONS: { key: AnswerKey; title: string; options: { label: string; value: string }[] }[] = [
  {
    key: "who",
    title: "Which best describes you?",
    options: ["Builder", "Landscaper", "Other trade", "Owner-builder"].map((v) => ({ label: v, value: v })),
  },
  {
    key: "machine",
    title: "Which machine do you need?",
    options: [
      { label: "1.7T Yanmar", value: "1.7T Mini Excavator (ViO17 Yanmar)" },
      { label: "3.5T Yanmar", value: "3.5T Excavator (ViO35-7 Yanmar)" },
      { label: "5.5T Yanmar", value: "5.5T Excavator (ViO55 Yanmar)" },
      { label: "Not sure", value: NOT_SURE },
    ],
  },
  {
    key: "length",
    title: "How long do you need it?",
    options: ["A day", "2 to 3 days", "A week", "Longer"].map((v) => ({ label: v, value: v })),
  },
];

const ATTACHMENTS = ["Hydraulic Hammer", "Auger Drive", "Rock Grab", "Sieve Bucket"];
const OWN_MACHINE = "My own machine";

// Attachment page: which attachment, then only the machine sizes that attachment comes in.
const attachmentQuestions = (attachment: string): typeof QUESTIONS => [
  { key: "attachment", title: "Which attachment do you need?", options: [...ATTACHMENTS, NOT_SURE].map((v) => ({ label: v === "Hydraulic Hammer" ? "Hammer (rock breaker)" : v, value: v })) },
  {
    key: "machine",
    title: "Which excavator is it for?",
    options: [
      ...[...new Set(equipmentData.Attachments.filter((a) => attachment === NOT_SURE || a.name.startsWith(attachment)).flatMap((a) => a.name.match(/[\d.]+T\b/) ?? []))]
        .sort((a, b) => parseFloat(a) - parseFloat(b))
        .map((size) => ({ label: `Build Hire ${size}`, value: size })),
      { label: OWN_MACHINE, value: OWN_MACHINE },
      { label: "Not sure", value: NOT_SURE },
    ],
  },
];

const inputClass =
  "w-full bg-card border border-secondary rounded-lg px-4 py-3 text-base text-foreground focus:border-[hsl(var(--emerald))] focus:outline-none transition-colors";

// machine: set on a machine landing page, so the machine question is skipped.
// formName: tells leads and GA4 which form was used ("machine_page" on the /equipment/ pages).
// attachments: the attachment page, which asks for the attachment and the machine it goes on.
// rateName: equipmentData name the rate comes from, when it is not the machine name sent with the lead.
export default function HireNowForm({ machine, cta = "Send to Build Hire", formName = "hire_now", attachments = false, rateName }: { machine?: string; cta?: string; formName?: "hire_now" | "machine_page"; attachments?: boolean; rateName?: string } = {}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<AnswerKey, string>>({ who: "", machine: machine ?? "", length: "", attachment: "" });
  const questions = attachments
    ? [...attachmentQuestions(answers.attachment), ...QUESTIONS.filter((q) => q.key !== "machine")]
    : machine ? QUESTIONS.filter((q) => q.key !== "machine") : QUESTIONS;
  const CONTACT_STEP = questions.length;
  const THANKS_STEP = CONTACT_STEP + 1;
  // What the lead and the thank you message say was booked.
  const attachment = answers.attachment === NOT_SURE ? "Attachment (not sure which yet)" : answers.attachment;
  const booked = !attachments ? answers.machine
    : answers.machine === OWN_MACHINE ? `${attachment} for the hirer's own machine`
    : answers.machine === NOT_SURE ? `${attachment}, machine size not sure yet`
    : `${attachment} with the ${answers.machine} excavator`;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  // The Lead event must fire once per booking, even on a double tap.
  const leadEventId = useRef("");
  const [sending, setSending] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);
  const [phonesShut, setPhonesShut] = useState(false);

  useEffect(() => {
    trackBuildHireEvent("booking_step_view", { booking_step: step + 1, booking_form: formName });
  }, [step, formName]);

  const choose = (key: AnswerKey, value: string) => {
    setAnswers((current) => ({ ...current, [key]: value }));
    setStep((current) => current + 1);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!isAustralianMobile(phone)) {
      setPhoneError(true);
      return;
    }
    if (sending) return;
    setSending(true);
    setSendFailed(false);

    // A second try after a failed send reuses the same event ID and does not count twice.
    const firstTry = !leadEventId.current;
    if (firstTry) leadEventId.current = newEventId();
    const eventId = leadEventId.current;
    // Send first, so a tracking tag that throws can never stop a lead.
    const sendResult = sendLead(
      { form: formName, who: answers.who, length: answers.length, machine: booked, name: name.trim(), phone: phone.trim(), email: email.trim() },
      eventId
    );
    try {
      if (firstTry) trackBuildHireEvent(
        "generate_lead",
        {
          lead_channel: "form",
          equipment_category: attachments ? "Attachments" : rateName ? "Mini Dumpers" : "Excavators",
          equipment_name: booked,
          customer_type: answers.who,
          hire_length: answers.length,
          booking_form: formName,
        },
        eventId
      );
    } catch {
      // Tracking must not affect the booking.
    }
    const ok = await sendResult;
    setSending(false);
    if (ok) {
      setPhonesShut(formName === "machine_page" && outsidePhoneHours());
      setStep(THANKS_STEP);
    } else setSendFailed(true);
  };

  const question = questions[step];
  const rate = rateName ? equipmentData["Mini Dumpers"].find((m) => m.name === rateName) : equipmentData.Excavators.find((m) => m.name === answers.machine);
  const attachmentRate = attachments ? equipmentData.Attachments.find((a) => a.name.startsWith(`${answers.attachment} ${answers.machine}`))?.rate : undefined;

  return (
    <div className="bg-background text-foreground rounded-2xl p-5 md:p-7 shadow-xl">
      {step < THANKS_STEP && (
        <>
          <p className="text-sm font-medium mb-3">
            {formName === "machine_page" && step === CONTACT_STEP
              ? "Last step: tell us where to send your dates and price."
              : `Answer ${questions.length} quick questions to check dates on your ${attachments ? "attachment" : "machine"}.`}
          </p>
          <div className="flex gap-1.5 mb-4" aria-hidden="true">
            {[...questions, null].map((_, i) => (
              <span key={i} className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-[hsl(var(--emerald))]" : "bg-secondary"}`} />
            ))}
          </div>
        </>
      )}

      {question && (
        <div>
          <h2 className="text-xl font-bold mb-3 leading-snug">{question.title}</h2>
          <div className="grid grid-cols-2 gap-2.5">
            {question.options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => choose(question.key, option.value)}
                className={`min-h-14 px-3 py-2 rounded-xl border text-base font-semibold transition-colors ${
                  answers[question.key] === option.value
                    ? "border-[hsl(var(--emerald))] bg-[hsl(var(--emerald))] text-white"
                    : "border-secondary bg-card hover:border-[hsl(var(--emerald))]"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === CONTACT_STEP && (
        <form onSubmit={handleSubmit}>
          <h2 className="text-xl font-bold mb-3 leading-snug">Where should we reply?</h2>
          <div className="space-y-3">
            <div>
              <label htmlFor="hn-name" className="text-sm font-medium mb-1 block">Full name</label>
              <input id="hn-name" name="name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor="hn-phone" className="text-sm font-medium mb-1 block">Mobile</label>
              <input
                id="hn-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                aria-invalid={phoneError}
                aria-describedby={phoneError ? "hn-phone-error" : undefined}
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setPhoneError(false);
                }}
                className={inputClass}
              />
              {phoneError && (
                <p id="hn-phone-error" role="alert" className="text-sm text-destructive mt-1">
                  Please enter an Australian mobile, for example 0412 345 678.
                </p>
              )}
              {formName === "machine_page" && <p className="text-sm text-muted-foreground mt-1">So we can call you with your dates and price.</p>}
            </div>
            <div>
              <label htmlFor="hn-email" className="text-sm font-medium mb-1 block">Email (optional)</label>
              <input id="hn-email" name="email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
            </div>
          </div>
          <button type="submit" disabled={sending} className="mt-4 w-full h-14 rounded-xl bg-[hsl(var(--emerald))] text-white font-bold text-lg disabled:opacity-60">
            {sending ? "Sending..." : cta}
          </button>
          {formName === "machine_page" && <p className="text-sm font-medium mt-2 text-center">{CALL_BACK}</p>}
          {sendFailed && (
            <p role="alert" className="text-sm text-destructive mt-2 text-center">
              <a href="tel:1300157882" className="underline font-semibold">{SEND_FAILED}</a>
            </p>
          )}
          <p className="text-xs text-muted-foreground mt-2 text-center">
            By sending, you're OK with Build Hire calling and texting you about your hire and machine availability.{" "}
            <a href="/privacy/" target="_blank" rel="noopener" className="underline">Privacy policy</a>
          </p>
        </form>
      )}

      {step > 0 && step < THANKS_STEP && (
        <button type="button" onClick={() => setStep(step - 1)} disabled={sending} className="mt-3 inline-flex min-h-[44px] items-center gap-1 text-sm text-muted-foreground">
          <ArrowLeft size={15} aria-hidden="true" /> Back
        </button>
      )}

      {step === THANKS_STEP && (
        <div role="status">
          <span className="w-11 h-11 rounded-full bg-[hsl(var(--emerald))] text-white flex items-center justify-center mb-3">
            <Check size={24} aria-hidden="true" />
          </span>
          <h2 className="text-xl font-bold mb-4 leading-snug">
            {phonesShut ? "Got it. Our phones open at 5am, and we'll call you after that." : "Got it. We'll call you within 10 minutes."}
          </h2>
          {formName === "machine_page" && (
            <p className="text-base">You sent: {booked.replace("the hirer's", "your")}, {answers.length === "Longer" ? "longer than a week" : answers.length.toLowerCase()}. We'll call <span className="whitespace-nowrap">{phone.trim()}</span>.</p>
          )}
          {rate && (
            <p className="text-sm mt-4">
              Your {rateName ? "mini dumper" : answers.machine.split(" ")[0]} hire: {money(rate.rate)} a day or {money(rate.weeklyRate ?? 0)} for a 7 day week{answers.machine.startsWith("14.5T") ? "" : ", including GST"}. We quote delivery when you book.
            </p>
          )}
          {attachmentRate && (
            <p className="text-sm mt-4">
              {answers.attachment}: {money(attachmentRate)} a day including GST, on top of the machine rate. We quote delivery when you book.
            </p>
          )}
          <p className="text-sm mt-3">
            {phonesShut ? "Rather call us? From 5am, ring" : "Rather talk? Call"}{" "}<a href="tel:1300157882" className={formName === "machine_page" ? "underline font-semibold whitespace-nowrap" : "underline font-semibold"}>1300 157 882</a>.
          </p>
        </div>
      )}
    </div>
  );
}
