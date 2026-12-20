import { site } from "@/data/site"
import { TrackedLink } from "@/components/tracked-link"

const waText = "Hi ADSBYNJ, I'd like to discuss a project."

export const whatsappHref = site.whatsapp ? `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(waText)}` : ""
export const bookingHref = site.booking || `mailto:${site.email}?subject=${encodeURIComponent("Discovery call")}&body=${encodeURIComponent("Hi ADSBYNJ,\n\nI'd like to book a discovery call. A few times that work for me:\n\n- \n- \n\nAbout the project:\n")}`

/** WhatsApp and discovery-call shortcuts. WhatsApp only shows once NEXT_PUBLIC_WHATSAPP_NUMBER is set. */
export function QuickContact({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  const ghost = tone === "dark" ? "btn ghost border-cream text-cream" : "btn ghost"
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {whatsappHref && (
        <TrackedLink href={whatsappHref} target="_blank" rel="noreferrer" className="btn lime" event="whatsapp_click" params={{ location: "contact" }} data-cursor="Chat">
          <WhatsAppIcon /> WhatsApp us
        </TrackedLink>
      )}
      <TrackedLink href={bookingHref} target={site.booking ? "_blank" : undefined} rel={site.booking ? "noreferrer" : undefined} className={ghost} event="discovery_call_click" params={{ location: "contact" }} data-cursor="Book">
        Book a discovery call <span className="arw">↗</span>
      </TrackedLink>
    </div>
  )
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z" />
    </svg>
  )
}
