"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 ease-out-soft",
        scrolled
          ? "bg-white/90 shadow-sm backdrop-blur-sm supports-[backdrop-filter]:bg-white/80"
          : "bg-white",
      )}
    >
      <div className="container-page flex h-16 items-center justify-between sm:h-20">
        <Link href="/" aria-label={`${siteConfig.name} — página inicial`} className="cursor-pointer">
          <Logo className="h-8 sm:h-10" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">
          {siteConfig.nav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "link-underline cursor-pointer text-sm font-medium transition-colors duration-200",
                  active ? "text-primary after:w-full" : "text-primary/70 hover:text-primary",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button href="/contato" size="md">
            Fale com um especialista
          </Button>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg text-primary cursor-pointer lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "grid overflow-hidden bg-white transition-[grid-template-rows] duration-300 ease-out-soft lg:hidden",
          open ? "grid-rows-[1fr] border-t border-border" : "grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0">
          <nav
            className="container-page flex flex-col gap-1 py-4"
            aria-label="Navegação móvel"
          >
            {siteConfig.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "cursor-pointer rounded-lg px-4 py-3 text-base font-medium transition-colors duration-200",
                    active ? "bg-muted text-primary" : "text-primary/80 hover:bg-muted",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            <Button href="/contato" className="mt-3 w-full">
              Fale com um especialista
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
