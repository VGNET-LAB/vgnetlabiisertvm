"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import PillNav from "@/components/ui/PillNav";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "About", href: "/#about" },
  { label: "Research", href: "/#research" },
  { label: "Projects", href: "/#projects" },
  { label: "People", href: "/#people" },
  { label: "Collaborators", href: "/#collaborators" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const navTheme = mounted && resolvedTheme === "light" ? "light" : "dark";

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full max-w-[100vw] pointer-events-none">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-6 lg:px-8 pt-3 sm:pt-4">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <div className="pointer-events-auto flex-1 min-w-0 flex items-center">
            <PillNav
              logo="/images/vgnet-logo.webp"
              logoAlt="VGNet Lab"
              logoHref="/"
              items={navItems}
              linkComponent={Link}
              theme={navTheme}
              itemStyle="pill"
              hoverEffect="fill"
              indicator="dot"
              layout="split"
              surface="glass"
              size="sm"
              bounce={0.3}
              stretch={0.5}
              collapse="never"
              intro
            />
          </div>

          <div className="pointer-events-auto shrink-0">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
