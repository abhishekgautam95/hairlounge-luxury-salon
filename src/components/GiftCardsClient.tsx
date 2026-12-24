"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Gift, MessageCircle, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { GlassCard } from "./GlassCard";
import { LiquidButton } from "./LiquidButton";
import { SectionHeader } from "./SectionHeader";

const PRESET_AMOUNTS = [150, 250, 500, 750];

export function GiftCardsClient() {
  const [amount, setAmount] = useState(250);
  const [customAmount, setCustomAmount] = useState("");
  const [recipient, setRecipient] = useState("Elena Sharma");
  const [sender, setSender] = useState("Aanya");
  const [message, setMessage] = useState(
    "For an unhurried afternoon of quiet luxury & champagne shine."
  );
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
  });
  const [voucherRef, setVoucherRef] = useState<string | null>(null);

  const effectiveAmount = useMemo(() => {
    const parsed = Number(customAmount);
    if (customAmount.trim() !== "" && !Number.isNaN(parsed) && parsed >= 25) {
      return Math.round(parsed);
    }
    return amount;
  }, [amount, customAmount]);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `HL-GC-${Math.floor(100000 + Math.random() * 900000)}`;
    setVoucherRef(ref);
  };

  const whatsappOrderUrl = useMemo(() => {
    const text = `Hi HAIRLOUNGE! I'd like to purchase a $${effectiveAmount} Digital Gift Card (${voucherRef ?? "Preview"}) for ${recipient || "a guest"} from ${sender || "me"}, scheduled for ${deliveryDate}. Note: "${message}"`;
    return `${siteConfig.links.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [effectiveAmount, voucherRef, recipient, sender, deliveryDate, message]);

  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pt-36">
      <SectionHeader
        indexLabel="08"
        eyebrow="Digital E-Vouchers"
        title="Gift an Hour of Quiet Luxury"
        description="Personalize an obsidian-and-champagne digital voucher valid across all signature hair rituals, balayage, skin spa treatments, and the private Bridal Suite."
      />

      <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
        {/* Live Interactive Foil Card Preview */}
        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <GlassCard
            active
            maxTilt={7}
            className="relative aspect-[1.62/1] w-full overflow-hidden rounded-[2rem] p-7 sm:p-9"
          >
            {/* Subtle brushed metallic sheen gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(600px_circle_at_15%_15%,rgba(248,233,203,0.18),transparent_55%),linear-gradient(135deg,rgba(17,24,39,0.92)_0%,rgba(7,10,16,0.98)_100%)]"
            />

            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6C48A]/55 bg-[#E6C48A]/12 font-editorial text-lg font-semibold text-[#F3DFBA]">
                    HL
                  </span>
                  <div>
                    <p className="font-editorial text-lg tracking-[0.22em] text-[#F8F5EF]">
                      HAIRLOUNGE
                    </p>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-[#E6C48A]">
                      Private Atelier Voucher
                    </p>
                  </div>
                </div>
                <span className="font-editorial text-4xl font-medium text-champagne-gradient sm:text-5xl">
                  ${effectiveAmount}
                </span>
              </div>

              <div className="my-4">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#9AA6BC]">
                  Presented To
                </p>
                <p className="mt-1 truncate font-editorial text-3xl italic text-[#F8F5EF] sm:text-4xl">
                  {recipient.trim() || "Valued Guest"}
                </p>
                <p className="mt-2 line-clamp-2 max-w-md text-xs leading-relaxed text-[#D7DCE5]/85">
                  “{message.trim() || "Enjoy a restorative ritual inside our sanctuary."}”
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[#E6C48A]/22 pt-3 text-[10px] uppercase tracking-[0.2em] text-[#B6C0D2]">
                <span>From {sender.trim() || "A Friend"}</span>
                <span className="font-mono text-[#F3DFBA]">
                  {voucherRef ?? `Valid • No Expiry`}
                </span>
              </div>
            </div>
          </GlassCard>

          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            {[
              { label: "Instant Delivery", sub: "Email or WhatsApp" },
              { label: "No Expiration", sub: "Redeem anytime" },
              { label: "All Rituals", sub: "Hair, Skin & Bridal" },
            ].map((item) => (
              <div key={item.label} className="glass-panel rounded-2xl p-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F3DFBA]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[10px] text-[#9AA6BC]">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Customization Form */}
        <div className="lg:col-span-6">
          <GlassCard tilt={false} className="p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C48A]">
              <Gift className="h-4 w-4" />
              <span>Personalize Voucher</span>
            </div>

            {voucherRef ? (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl border border-[#E6C48A]/45 bg-[#E6C48A]/10 p-6">
                  <CheckCircle2 className="h-8 w-8 text-[#E6C48A]" />
                  <h2 className="mt-3 font-editorial text-3xl text-[#F8F5EF]">
                    Voucher Draft Created
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#D7DCE5]">
                    Your <span className="text-[#F3DFBA]">${effectiveAmount}</span> e-voucher preview for{" "}
                    <span className="text-[#F3DFBA]">{recipient}</span> is ready under reference{" "}
                    <span className="font-mono text-[#F3DFBA]">{voucherRef}</span>. Complete payment &amp; delivery via our WhatsApp concierge.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <LiquidButton
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="gold"
                    size="md"
                    className="flex-1"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Complete on WhatsApp</span>
                  </LiquidButton>
                  <LiquidButton
                    variant="glass"
                    size="md"
                    onClick={() => setVoucherRef(null)}
                  >
                    Edit Voucher
                  </LiquidButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleGenerate} className="mt-6 space-y-5">
                <div>
                  <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D7DCE5]">
                    Select Value
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {PRESET_AMOUNTS.map((val) => {
                      const active = customAmount.trim() === "" && amount === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => {
                            setAmount(val);
                            setCustomAmount("");
                          }}
                          className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-all ${
                            active
                              ? "border-[#E6C48A] bg-gradient-to-r from-[#F3DFBA] via-[#E6C48A] to-[#C99E5F] text-[#0B0F17]"
                              : "border-white/12 bg-[#0B0F17]/60 text-[#F3DFBA] hover:border-[#E6C48A]/50"
                          }`}
                        >
                          ${val}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    type="number"
                    min={25}
                    max={5000}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Or enter custom amount ($25 – $5,000)"
                    className="hl-input mt-3 text-sm"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="gc-recipient"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7DCE5]"
                    >
                      Recipient Name
                    </label>
                    <input
                      id="gc-recipient"
                      type="text"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="hl-input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="gc-sender"
                      className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7DCE5]"
                    >
                      From
                    </label>
                    <input
                      id="gc-sender"
                      type="text"
                      value={sender}
                      onChange={(e) => setSender(e.target.value)}
                      className="hl-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="gc-date"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7DCE5]"
                  >
                    Scheduled Delivery Date
                  </label>
                  <input
                    id="gc-date"
                    type="date"
                    value={deliveryDate}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="hl-input max-w-xs [color-scheme:dark]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="gc-message"
                    className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7DCE5]"
                  >
                    Personal Dedication
                  </label>
                  <textarea
                    id="gc-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="hl-input resize-none"
                  />
                </div>

                <LiquidButton type="submit" variant="gold" size="lg" className="w-full">
                  <Sparkles className="h-4 w-4" />
                  <span>Preview &amp; Order ${effectiveAmount} Voucher</span>
                </LiquidButton>
              </form>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
