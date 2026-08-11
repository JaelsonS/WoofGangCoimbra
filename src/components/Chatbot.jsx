import { useState } from "react";
import { X, MessageCircle } from "lucide-react";
import { IconWhatsApp } from "@/components/BrandIcons";
import { wa, MAPS_URL, PHONE, HOURS_NOTE } from "@/data/site";

const QUICK = [
  {
    label: "Falar com a loja",
    reply: "Perfeito! Vou abrir o WhatsApp para falar com a Woof Gang.",
    href: wa("Olá Woof Gang! Gostaria de falar convosco."),
  },
  {
    label: "Ver categorias",
    reply: "Temos nutrição animal, produtos agrícolas, ferragens e ferramentas.",
    href: "#categorias",
  },
  {
    label: "Onde ficam?",
    reply: "Edifício Ónix, R. de Alcorredores 115, Fração G, 3020-923 Torre de Vilela.",
    href: MAPS_URL,
  },
  {
    label: "Horário",
    reply: `${HOURS_NOTE}\nPara a tabela completa, contacte-nos.`,
  },
  {
    label: "Ligar",
    reply: `Pode ligar para ${PHONE}.`,
    href: `tel:+351918863328`,
  },
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Olá! Bem-vindo à Woof Gang.\n\nPosso ajudar com contacto, localização ou categorias da loja.",
    },
  ]);

  const showTip = hovered && !open;

  const openWhatsApp = (url = wa("Olá Woof Gang! Preciso de ajuda.")) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const pick = (q) => {
    setMessages((m) => [...m, { from: "user", text: q.label }, { from: "bot", text: q.reply }]);

    if (!q.href) return;

    if (q.href.startsWith("#")) {
      setOpen(false);
      const el = document.querySelector(q.href);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (q.href.startsWith("tel:")) {
      window.location.href = q.href;
      return;
    }

    if (q.href.includes("wa.me") || q.href.includes("whatsapp")) {
      setTimeout(() => openWhatsApp(q.href), 600);
      return;
    }

    window.open(q.href, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex items-end gap-3">
      {showTip && (
        <div className="pointer-events-none mb-2 hidden max-w-[220px] rounded-2xl border border-black/5 bg-white px-4 py-3 shadow-soft sm:block">
          <p className="text-sm font-bold text-ink">Precisa de ajuda?</p>
          <p className="text-xs text-subtle">Clique para falar connosco.</p>
        </div>
      )}

      <div className="relative">
        {open && (
          <div
            role="dialog"
            aria-label="Assistente Woof Gang"
            className="absolute bottom-16 right-0 mb-2 w-[min(100vw-2rem,22rem)] overflow-hidden rounded-[1.6rem] border border-black/5 bg-white shadow-hover"
          >
            <div className="flex items-center justify-between bg-verde px-4 py-3 text-white">
              <div>
                <p className="text-sm font-bold">Woof Gang</p>
                <p className="text-xs text-white/85">Assistente rápido</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/15"
                aria-label="Fechar assistente"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-64 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    m.from === "bot" ? "bg-verde-light text-ink" : "ml-auto bg-ink text-white"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div className="grid gap-2 border-t border-black/5 p-3">
              {QUICK.map((q) => (
                <button
                  key={q.label}
                  type="button"
                  onClick={() => pick(q)}
                  className="rounded-xl bg-black/[0.03] px-3 py-2.5 text-left text-sm font-semibold text-ink transition-colors hover:bg-verde-light"
                >
                  {q.label}
                </button>
              ))}
              <a
                href={wa("Olá Woof Gang!")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-2.5 text-sm font-bold text-white"
              >
                <IconWhatsApp className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          data-testid="chatbot-toggle"
          className="grid h-14 w-14 place-items-center rounded-full bg-verde text-white shadow-hover transition-transform duration-300 hover:scale-105"
          aria-label={open ? "Fechar assistente" : "Abrir assistente"}
        >
          {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </button>
      </div>
    </div>
  );
}
