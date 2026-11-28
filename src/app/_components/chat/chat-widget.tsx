"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X, Minus, Send, RotateCcw } from "lucide-react";

import { BRAND } from "~/config/brand";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface Message {
  id: string;
  role: "assistant" | "user";
  text: string;
  timestamp: Date;
}

/* ------------------------------------------------------------------ */
/*  Quick-action buttons shown after the welcome message               */
/* ------------------------------------------------------------------ */

const QUICK_ACTIONS = [
  { label: "Book an Appointment", href: "/book", icon: "calendar" },
  { label: "Our Services", href: "/#services", icon: "services" },
  { label: "Our Doctors", href: "/specialists", icon: "doctors" },
  { label: "Maternity Care", href: "/services/maternity", icon: "maternity" },
  { label: "Fertility & IVF", href: "/fertility-ivf", icon: "fertility" },
  { label: "Fetal Medicine", href: "/services/fetal-medicine", icon: "fetal" },
  { label: "Newborn & Child Care", href: "/services/newborn-paediatrics", icon: "newborn" },
  { label: "Hospital Location", href: "/contact", icon: "location" },
] as const;

/* ------------------------------------------------------------------ */
/*  Inline SVG icons for quick actions                                 */
/* ------------------------------------------------------------------ */

function QuickIcon({ name }: { name: string }) {
  const cls = "size-5 shrink-0 text-[#F43F83]";
  switch (name) {
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={cls}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
      );
    case "services":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={cls}><circle cx="12" cy="12" r="10" /><path d="M12 8v8M8 12h8" /></svg>
      );
    case "doctors":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={cls}><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M19 8v6M22 11h-6" /></svg>
      );
    case "maternity":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={cls}><circle cx="12" cy="6" r="3" /><path d="M12 9c-4 0-6 3-6 6v1h4l1 6h2l1-6h4v-1c0-3-2-6-6-6Z" /></svg>
      );
    case "fertility":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
      );
    case "fetal":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={cls}><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><circle cx="12" cy="10" r="3" /></svg>
      );
    case "newborn":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={cls}><circle cx="12" cy="8" r="4" /><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /></svg>
      );
    case "location":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={cls}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
      );
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/*  Brand AI logo: heart + plus in a chat bubble                       */
/* ------------------------------------------------------------------ */

function BirthRootsAILogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 56" fill="none" className={className}>
      <circle cx="28" cy="28" r="28" fill="url(#br-grad)" />
      {/* Heart */}
      <path
        d="M28 40s-11-7.2-11-14.5c0-3.5 2.5-6.5 5.5-6.5 2 0 3.8 1.2 5.5 3.5 1.7-2.3 3.5-3.5 5.5-3.5 3 0 5.5 3 5.5 6.5C39 32.8 28 40 28 40Z"
        fill="#fff"
      />
      {/* Plus */}
      <rect x="25.5" y="24" width="5" height="12" rx="1.2" fill="#F43F83" />
      <rect x="22" y="27.5" width="12" height="5" rx="1.2" fill="#F43F83" />
      <defs>
        <linearGradient id="br-grad" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F43F83" />
          <stop offset="1" stopColor="#E91E6B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Local knowledge base for offline responses                         */
/* ------------------------------------------------------------------ */

const KNOWLEDGE: Record<string, string> = {
  services:
    "We offer Maternity & Obstetrics, Gynaecology, Laparoscopy, Fertility & IVF, Fetal Medicine, and Newborn & Paediatric Care. Would you like to know more about any specific service?",
  appointment:
    `You can book an appointment by visiting our booking page or calling us at ${BRAND.helpline.label}. Our team will help you schedule a consultation with the right specialist.`,
  location:
    `We are located at ${BRAND.address.street}, ${BRAND.address.city}, ${BRAND.address.region} ${BRAND.address.postalCode}. You can find directions on Google Maps.`,
  doctors:
    "Our team is led by Dr. Shruthi Goli along with experienced specialists in obstetrics, gynaecology, fertility, fetal medicine, and paediatrics. Visit our Specialists page for the full team.",
  fertility:
    "Our Fertility & IVF centre offers comprehensive reproductive medicine — from initial evaluation to IUI, IVF, ICSI, and embryo freezing. Book a confidential consultation to discuss your options.",
  maternity:
    "Our maternity services include antenatal care, high-risk pregnancy management, painless delivery, C-section, and postpartum care in a comfortable, family-friendly environment.",
  fetal:
    "Our Fetal Medicine unit provides advanced prenatal screening, NT scans, anomaly scans, and Doppler studies to monitor your baby's health throughout pregnancy.",
  newborn:
    "We have a well-equipped NICU and experienced paediatricians providing round-the-clock newborn care, vaccinations, and growth monitoring.",
  contact:
    `You can reach us at ${BRAND.helpline.label}. For WhatsApp enquiries, message us at +91 96668 90099. We're here to help!`,
  hours:
    "Our hospital is open for consultations. For appointment timings and emergency services, please call us at " + BRAND.helpline.label + ".",
};

function getLocalReply(text: string): string {
  const lower = text.toLowerCase();
  if (/book|appoint|schedule|visit/i.test(lower)) return KNOWLEDGE.appointment!;
  if (/service|offer|provide|treatment/i.test(lower)) return KNOWLEDGE.services!;
  if (/locat|address|direction|where|map|reach/i.test(lower)) return KNOWLEDGE.location!;
  if (/doctor|specialist|team|staff|shruthi/i.test(lower)) return KNOWLEDGE.doctors!;
  if (/fertil|ivf|iui|icsi|infertil|conceiv/i.test(lower)) return KNOWLEDGE.fertility!;
  if (/matern|pregnan|deliver|antenatal|obstet/i.test(lower)) return KNOWLEDGE.maternity!;
  if (/fetal|scan|ultrasound|anomaly|doppler/i.test(lower)) return KNOWLEDGE.fetal!;
  if (/newborn|baby|nicu|paediat|pediatr|child|vaccin/i.test(lower)) return KNOWLEDGE.newborn!;
  if (/contact|call|phone|whatsapp|number/i.test(lower)) return KNOWLEDGE.contact!;
  if (/hour|time|open|close|when/i.test(lower)) return KNOWLEDGE.hours!;
  if (/hello|hi|hey|good\s*(morning|afternoon|evening)/i.test(lower))
    return "Hello! Welcome to Birth Roots Hospital. How can I help you today? You can ask about our services, doctors, appointments, or anything else.";
  if (/thank|thanks/i.test(lower))
    return "You're welcome! If you have any other questions, feel free to ask. We're always here to help.";
  return `Thank you for your question. For the most accurate information, I'd recommend speaking with our team directly. You can call us at ${BRAND.helpline.label} or visit our hospital. Is there anything else I can help with?`;
}

/* ------------------------------------------------------------------ */
/*  WhatsApp icon                                                      */
/* ------------------------------------------------------------------ */

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Main widget                                                        */
/* ------------------------------------------------------------------ */

const WHATSAPP_URL =
  "https://wa.me/919666890099?text=Hello%20Birth%20Roots%20Hospital%2C%20I%20would%20like%20to%20enquire%20about%20your%20services.";

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  text: "Hello! 👋\nWelcome to Birth Roots Hospital.\nHow can I help you today?",
  timestamp: new Date(),
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [minimised, setMinimised] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing, scrollToBottom]);

  useEffect(() => {
    if (open && !minimised) inputRef.current?.focus();
  }, [open, minimised]);

  const addReply = useCallback(
    (text: string) => {
      setTyping(true);
      const delay = 400 + Math.random() * 600;
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { id: crypto.randomUUID(), role: "assistant", text, timestamp: new Date() },
        ]);
        setTyping(false);
      }, delay);
    },
    [],
  );

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: "user", text: trimmed, timestamp: new Date() },
    ]);
    setInput("");
    addReply(getLocalReply(trimmed));
  }, [input, addReply]);

  const handleQuickAction = useCallback(
    (action: (typeof QUICK_ACTIONS)[number]) => {
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "user", text: action.label, timestamp: new Date() },
      ]);
      const reply = getLocalReply(action.label);
      addReply(reply);
    },
    [addReply],
  );

  const resetChat = useCallback(() => {
    setMessages([{ ...WELCOME, timestamp: new Date() }]);
    setInput("");
    setTyping(false);
  }, []);

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });

  const showQuickActions = messages.length === 1 && messages[0]!.id === "welcome";

  return (
    <>
      {/* ---- Chat window ---- */}
      {open && !minimised && (
        <div
          className="fixed z-50 flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_12px_48px_-8px_rgba(0,0,0,0.18)]
            right-4 bottom-[9.5rem] w-[calc(100vw-2rem)] max-w-[380px]
            h-[min(540px,calc(100dvh-11rem))]
            min-[1360px]:bottom-24 min-[1360px]:h-[min(560px,calc(100dvh-7rem))]"
          role="dialog"
          aria-label="Birth Roots AI Assistant"
        >
          {/* Header */}
          <div className="flex items-center gap-3 bg-gradient-to-r from-[#F43F83] to-[#E91E6B] px-4 py-3">
            <BirthRootsAILogo className="size-10 shrink-0 rounded-full ring-2 ring-white/30" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[0.95rem] font-bold text-white">Birth Roots AI Assistant</p>
              <p className="truncate text-[0.72rem] text-white/80">Your Hospital Support &bull; Always Here to Help</p>
              <span className="mt-0.5 inline-flex items-center gap-1 text-[0.68rem] text-white/90">
                <span className="size-1.5 rounded-full bg-green-400" />
                Online
              </span>
            </div>
            <button
              onClick={() => setMinimised(true)}
              className="grid size-8 place-items-center rounded-full text-white/80 transition hover:bg-white/20 hover:text-white"
              aria-label="Minimise chat"
            >
              <Minus className="size-4" />
            </button>
            <button
              onClick={() => setOpen(false)}
              className="grid size-8 place-items-center rounded-full text-white/80 transition hover:bg-white/20 hover:text-white"
              aria-label="Close chat"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#FFF8FB] p-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className="max-w-[85%]">
                  {msg.role === "assistant" && (
                    <div className="mb-1 flex items-center gap-2">
                      <BirthRootsAILogo className="size-6" />
                    </div>
                  )}
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-[0.88rem] leading-relaxed ${
                      msg.role === "user"
                        ? "bg-gradient-to-r from-[#F43F83] to-[#E91E6B] text-white"
                        : "bg-white text-[#35172B] shadow-sm ring-1 ring-[#F9E6EF]"
                    }`}
                  >
                    {msg.text.split("\n").map((line, i) => (
                      <span key={i}>
                        {line}
                        {i < msg.text.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                  <p className={`mt-1 text-[0.65rem] text-[#9CA3AF] ${msg.role === "user" ? "text-right" : ""}`}>
                    {formatTime(msg.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {/* Quick actions */}
            {showQuickActions && (
              <div className="grid grid-cols-2 gap-2 pt-1">
                {QUICK_ACTIONS.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => handleQuickAction(action)}
                    className="flex items-center gap-2 rounded-xl border border-[#F9E6EF] bg-white px-3 py-2.5 text-left text-[0.8rem] font-semibold text-[#35172B] shadow-sm transition hover:border-[#F43F83]/40 hover:shadow-md active:scale-[0.97]"
                  >
                    <QuickIcon name={action.icon} />
                    <span className="leading-snug">{action.label}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Typing indicator */}
            {typing && (
              <div className="flex items-center gap-2">
                <BirthRootsAILogo className="size-6" />
                <div className="flex gap-1 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-[#F9E6EF]">
                  <span className="size-2 animate-bounce rounded-full bg-[#F43F83]/50 [animation-delay:0ms]" />
                  <span className="size-2 animate-bounce rounded-full bg-[#F43F83]/50 [animation-delay:150ms]" />
                  <span className="size-2 animate-bounce rounded-full bg-[#F43F83]/50 [animation-delay:300ms]" />
                </div>
              </div>
            )}
          </div>

          {/* Footer / input */}
          <div className="border-t border-[#F9E6EF] bg-white px-3 py-2.5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 rounded-full border border-[#F0E0E8] bg-[#FFF8FB] px-4 py-2.5 text-[0.88rem] text-[#35172B] outline-none placeholder:text-[#B0A0A8] focus:border-[#F43F83]/50 focus:ring-2 focus:ring-[#F43F83]/20"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-r from-[#F43F83] to-[#E91E6B] text-white shadow-md transition hover:shadow-lg disabled:opacity-40 disabled:shadow-none"
                aria-label="Send message"
              >
                <Send className="size-4" />
              </button>
            </form>
            <div className="mt-2 flex items-center justify-between">
              <button
                onClick={resetChat}
                className="flex items-center gap-1 text-[0.72rem] text-[#9CA3AF] transition hover:text-[#F43F83]"
              >
                <RotateCcw className="size-3" />
                Restart
              </button>
              <p className="text-[0.68rem] text-[#B0A0A8]">
                This assistant provides general information only and is not a substitute for medical advice.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ---- Floating buttons ---- */}
      <div
        className="fixed z-50 flex flex-col items-center gap-3
          right-4 bottom-[5.5rem]
          min-[1360px]:bottom-6"
      >
        {/* AI Chatbot button */}
        <button
          onClick={() => {
            if (minimised) {
              setMinimised(false);
            } else {
              setOpen(!open);
            }
          }}
          className="group relative grid size-14 place-items-center rounded-full shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
          aria-label={open ? "Close AI Assistant" : "Open AI Assistant"}
        >
          {open ? (
            <div className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-[#F43F83] to-[#E91E6B]">
              <X className="size-6 text-white" />
            </div>
          ) : (
            <BirthRootsAILogo className="size-14" />
          )}
          {/* Pulse ring when closed */}
          {!open && (
            <span className="absolute inset-0 animate-ping rounded-full bg-[#F43F83]/20 [animation-duration:3s]" />
          )}
        </button>

        {/* WhatsApp button */}
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="grid size-14 place-items-center rounded-full bg-[#25D366] shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl active:scale-95"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon className="size-7 text-white" />
        </a>
      </div>
    </>
  );
}
