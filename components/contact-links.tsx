import { contactLinks } from "@/content/contact-links";

const destinations = [
  {
    key: "instagram",
    label: "Instagram",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.4" cy="6.7" r="1.1" />
      </>
    ),
  },
  {
    key: "facebook",
    label: "Facebook",
    icon: <path d="M14 22v-9h3l.5-3.5H14V7.25c0-1 .3-1.75 1.8-1.75h1.9V2.3a25 25 0 0 0-2.8-.2c-2.8 0-4.7 1.7-4.7 4.8v2.6H7V13h3.2v9H14Z" />,
  },
] as const;

export function SocialLinks() {
  return (
    <div className="footer-social-links">
      {destinations.filter(({ key }) => contactLinks[key]).map(({ key, label, icon }) => {
        const href = contactLinks[key];
        const title = href.startsWith("https://example.com/") ? `${label} (provvisorio)` : label;

        return (
          <a
            key={key}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} (si apre in una nuova scheda)`}
            title={title}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              {icon}
            </svg>
          </a>
        );
      })}
    </div>
  );
}

export function FloatingWhatsApp() {
  return (
    <a className="whatsapp-float" href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer"
      aria-label="Scrivici su WhatsApp (si apre in una nuova scheda)">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.7A9 9 0 0 1 7.6 19.5L3 21l1.5-4.4A9 9 0 1 1 21 11.7Z" />
        <path d="M8.4 7.5c-.7.2-1.1 1-1 1.8.3 2.9 3.5 6.1 6.4 6.4.9.1 1.7-.3 1.9-1l.2-.7-2.5-1.3-.9 1a6.9 6.9 0 0 1-3-3l1-.9-1.3-2.5-.8.2Z" />
      </svg>
    </a>
  );
}
