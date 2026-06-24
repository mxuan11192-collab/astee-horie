"use client";

import { BrandLogo } from "@/components/layout/BrandLogo";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { company } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Menu, Moon, Phone, Sun, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const tCompany = useTranslations("company");
  const hotline = company.contact.hotlineDisplay || company.contact.hotline;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/products", label: t("products") },
    { href: "/services", label: t("services") },
    { href: "/careers", label: t("careers") },
    { href: "/contact", label: t("contact") },
  ];

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleNavClick = (href: string, e: React.MouseEvent) => {
    if (href.includes("#")) return;
    if (href === "/" && pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-[#F7F5F2]/95 shadow-lg backdrop-blur-md dark:bg-gray-900/95"
          : "bg-transparent",
      )}
    >
      <div className="hidden border-b border-primary/10 bg-primary py-2 text-sm text-white lg:block">
        <div className="container mx-auto flex items-center justify-between px-4">
          <span>{tCompany("workingHours")}</span>
          <div className="flex items-center gap-4">
            <a href={`tel:${company.contact.hotline}`} className="flex items-center gap-1 hover:underline">
              <Phone className="h-4 w-4" />
              {hotline}
            </a>
            <a href={company.contact.zalo} target="_blank" rel="noopener noreferrer" className="hover:underline">
              Zalo
            </a>
          </div>
        </div>
      </div>

      <div className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link
          href="/"
          className="flex items-center"
          aria-label={tCompany("name")}
          onClick={(e) => handleNavClick("/", e)}
        >
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary",
                pathname === link.href ? "bg-primary/10 text-primary" : "text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden lg:flex">
            <LanguageSwitcher variant="header" />
          </div>
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-lg p-2 text-foreground hover:bg-primary/10"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          )}
          <a
            href={`tel:${company.contact.hotline}`}
            className="hidden rounded-xl bg-green-600 p-2.5 text-white hover:bg-green-700 md:flex"
            aria-label={tc("callNow")}
          >
            <Phone className="h-5 w-5" />
          </a>
          <a
            href={company.contact.zalo}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-xl bg-[#0068FF] p-2.5 text-white hover:bg-blue-600 lg:flex"
          >
            Zalo
          </a>
          <Button href="/contact#quote" size="sm" className="hidden sm:inline-flex">
            {tc("getQuote")}
          </Button>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-foreground hover:bg-primary/10 xl:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-[#F7F5F2] px-4 py-4 dark:bg-gray-900 xl:hidden">
          <LanguageSwitcher variant="menu" className="mb-4" />
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-lg px-4 py-3 font-medium",
                  pathname === link.href
                    ? "bg-primary/10 text-primary"
                    : "text-foreground hover:bg-primary/5",
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-4 flex gap-2">
              <Button href={`tel:${company.contact.hotline}`} variant="outline" size="sm" className="flex-1">
                <Phone className="h-4 w-4" /> {tc("callNow")}
              </Button>
              <Button href="/contact#quote" size="sm" className="flex-1">
                {tc("getQuote")}
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
