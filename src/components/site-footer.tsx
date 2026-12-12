import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin } from "lucide-react";
import { useEffect, useState } from "react";
import { useSiteSettings } from "@/lib/site-settings";

export function SiteFooter() {
  const { logoUrl, contactEmail, instagramUrl, linkedinUrl } = useSiteSettings();
  const [email, setEmail] = useState<string | null>(null);

  // Assemble email only in the browser to resist scraping the initial HTML.
  useEffect(() => {
    setEmail(contactEmail);
  }, [contactEmail]);

  return (
    <footer
      className="mt-24 border-t border-black/20"
      style={{ backgroundColor: "var(--brand-dark)", color: "var(--brand-cream)" }}
    >
      <div className="container-wcrn grid gap-10 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <img src={logoUrl} alt="WCRN logo" className="h-10 w-10 rounded-sm object-cover" />
            ) : (
              <div
                aria-hidden
                className="grid h-10 w-10 place-items-center rounded-sm text-[10px] font-bold uppercase tracking-widest"
                style={{ backgroundColor: "var(--brand-cream)", color: "var(--brand-dark)" }}
              >
                Logo
              </div>
            )}
            <span
              className="text-xl font-bold tracking-wide"
              style={{ fontFamily: "var(--font-display)" }}
            >
              WCRN
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm opacity-80">
            Wildlife Conservation &amp; Research Network, a global community documenting,
            researching, and protecting wildlife.
          </p>
        </div>

        <div>
          <h3
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--brand-cream)", opacity: 0.7, fontFamily: "var(--font-sans)" }}
          >
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/research" className="opacity-85 hover:opacity-100">Research</Link></li>
            <li><Link to="/stories" className="opacity-85 hover:opacity-100">Stories</Link></li>
            <li><Link to="/gallery" className="opacity-85 hover:opacity-100">Gallery</Link></li>
            <li><Link to="/projects" className="opacity-85 hover:opacity-100">Projects</Link></li>
            <li><Link to="/join" className="opacity-85 hover:opacity-100">Join Us</Link></li>
          </ul>
        </div>

        <div>
          <h3
            className="text-sm font-semibold uppercase tracking-widest"
            style={{ color: "var(--brand-cream)", opacity: 0.7, fontFamily: "var(--font-sans)" }}
          >
            Connect
          </h3>
          <div className="mt-4 flex items-center gap-4">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="opacity-85 hover:opacity-100"
            >
              <Instagram size={20} />
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="opacity-85 hover:opacity-100"
            >
              <Linkedin size={20} />
            </a>
          </div>
          <p className="mt-6 text-sm opacity-80">
            Contact:{" "}
            {email ? (
              <button
                type="button"
                onClick={() => {
                  window.location.href = `mailto:${email}`;
                }}
                className="underline underline-offset-4 hover:opacity-100"
              >
                {email}
              </button>
            ) : (
              <span className="opacity-60">loading…</span>
            )}
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-wcrn flex flex-col items-center justify-between gap-2 py-6 text-xs opacity-70 md:flex-row">
          <span>© {new Date().getFullYear()} Wildlife Conservation &amp; Research Network</span>
          <span>Built with care for wild places.</span>
        </div>
      </div>
    </footer>
  );
}
