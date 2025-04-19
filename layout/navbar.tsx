"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";
import { Button } from "@/ui-components/button";
import { LanguageSwitcher } from "@/locale/language-switcher";
import { ThemeSwitcher } from "@/components/theme-switcher";

interface NavbarProps {
  className?: string;
}

export function Navbar({ className }: NavbarProps) {
  const pathname = usePathname();
  const { theme, resolvedTheme } = useTheme();
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark";
  const isDarkMode = resolvedTheme === "dark" || theme === "dark";

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Dashboard", href: "/dashboard" },
    { label: "Users", href: "/users" },
    { label: "Settings", href: "/settings" },
  ];

  return (
    <header
      className={cn(
        "border-b bg-background transition-all duration-300",
        isGradientTheme && "gradient-transition",
        theme === "royal-blue" &&
          "bg-gradient-to-r from-[#0288d1] to-[#01579b]",
        isGradientTheme &&
          theme === "sky-blue-dark" &&
          "bg-gradient-to-br from-[#90CAF9] to-[#82B1FF]",

        className
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <span className={cn("font-bold", isGradientTheme && "text-white")}>
              Next.js UI
            </span>
          </Link>
          <nav className="hidden md:flex gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.href
                    ? isGradientTheme
                      ? "text-white font-bold"
                      : "text-foreground"
                    : isGradientTheme
                    ? "text-white/80"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <ThemeSwitcher />
          <LanguageSwitcher />
          <Link href="/auth/login">
            <Button
              variant={isGradientTheme ? "secondary" : "outline"}
              size="sm"
              className={cn(
                isGradientTheme &&
                  "bg-white/20 text-white border-white/30 hover:bg-white/30"
              )}
            >
              Sign In
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
