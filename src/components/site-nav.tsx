import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useSiteSettings } from "@/lib/site-settings";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/research", label: "Research" },
  { to: "/stories", label: "Stories" },
  { to: "/gallery", label: "Gallery" },
  { to: "/projects", label: "Projects" },
  { to: "/resources", label: "Resources" },
  { to: "/join", label: "Join Us" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const { logoUrl } = useSiteSettings();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-black/10 backdrop-blur"
      style={{ backgroundColor: "color-mix(in oklab, var(--brand-dark) 96%, transparent)" }}
    >
      <div className="container-wcrn flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          {logoUrl ? (
            <img
              src={logoUrl}
              alt="WCRN logo"
              className="h-9 w-9 rounded-sm object-cover"
            />
          ) : (
            <div
              aria-hidden
              className="grid h-9 w-9 place-items-center rounded-sm text-[10px] font-bold uppercase tracking-widest"
              style={{ backgroundColor: "var(--brand-cream)", color: "var(--brand-dark)" }}
            >
              Logo
            </div>
          )}
          <span
            className="font-display text-lg font-bold tracking-wide"
            style={{ color: "var(--brand-cream)", fontFamily: "var(--font-display)" }}
          >
            WCRN
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="rounded-md px-3 py-2 text-sm font-medium transition-colors"
              style={{ color: "color-mix(in oklab, var(--brand-cream) 85%, transparent)" }}
              activeProps={{
                style: {
                  color: "var(--brand-cream)",
                  backgroundColor: "color-mix(in oklab, var(--brand-cream) 12%, transparent)",
                },
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-md lg:hidden"
          style={{ color: "var(--brand-cream)" }}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          className="lg:hidden"
          style={{ backgroundColor: "var(--brand-dark)" }}
        >
          <div className="container-wcrn flex flex-col py-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                activeOptions={{ exact: item.to === "/" }}
                className="rounded-md px-3 py-3 text-base font-medium"
                style={{ color: "color-mix(in oklab, var(--brand-cream) 85%, transparent)" }}
                activeProps={{
                  style: {
                    color: "var(--brand-cream)",
                    backgroundColor: "color-mix(in oklab, var(--brand-cream) 12%, transparent)",
                  },
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
