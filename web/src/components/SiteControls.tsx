import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, Languages, Menu, Monitor, Moon, Sun, X } from "lucide-react";
import { useEffect, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/Button";
import { getLocalizedPath, getMessages, type Locale } from "@/lib/i18n";
import { normalizeTheme, resolveTheme, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface SiteControlsProps {
  locale: Locale;
  alternateLocalePath: string;
  currentPath: string;
}

const themeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

const themeChangeEvent = "portfolio-theme-change";

function subscribeToTheme(callback: () => void): () => void {
  window.addEventListener("storage", callback);
  window.addEventListener(themeChangeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(themeChangeEvent, callback);
  };
}

function getThemeSnapshot(): Theme {
  return normalizeTheme(window.localStorage.getItem("portfolio-theme"));
}

function getServerThemeSnapshot(): Theme {
  return "system";
}

function applyTheme(theme: Theme): void {
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const resolved = resolveTheme(theme, prefersDark);
  document.documentElement.dataset.theme = resolved;
  document.documentElement.style.colorScheme = resolved;
}

function ResumeLinks({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);

  return (
    <div className="flex flex-wrap gap-2">
      <Button asChild variant="outline">
        <a href="/assets/resume/resume-zh.pdf">{messages.actions.resumeZh}</a>
      </Button>
      <Button asChild variant="outline">
        <a href="/assets/resume/resume-en.pdf">{messages.actions.resumeEn}</a>
      </Button>
    </div>
  );
}

function ThemeMenu({ locale }: { locale: Locale }) {
  const messages = getMessages(locale);
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    applyTheme(theme);

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      if (theme === "system") {
        applyTheme("system");
      }
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [theme]);

  const selectTheme = (nextTheme: Theme) => {
    window.localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
    window.dispatchEvent(new Event(themeChangeEvent));
  };

  const CurrentIcon = themeIcons[theme];

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button variant="icon" aria-label={messages.actions.changeTheme}>
          <CurrentIcon aria-hidden="true" size={18} />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          className="z-50 min-w-40 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl"
          sideOffset={8}
        >
          <DropdownMenu.RadioGroup
            value={theme}
            onValueChange={(value) => selectTheme(value as Theme)}
          >
            {(["system", "light", "dark"] as const).map((value) => {
              const Icon = themeIcons[value];
              return (
                <DropdownMenu.RadioItem
                  key={value}
                  value={value}
                  className="flex min-h-11 cursor-default items-center gap-2 rounded-xl px-3 text-sm outline-none data-[highlighted]:bg-[var(--surface-strong)]"
                >
                  <Icon aria-hidden="true" size={17} />
                  <span className="flex-1">{messages.theme[value]}</span>
                  <DropdownMenu.ItemIndicator>
                    <Check aria-hidden="true" size={16} />
                  </DropdownMenu.ItemIndicator>
                </DropdownMenu.RadioItem>
              );
            })}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

function Navigation({
  locale,
  currentPath,
}: Pick<SiteControlsProps, "locale" | "currentPath">) {
  const messages = getMessages(locale);
  const homePath = getLocalizedPath(locale, "/");
  const items = [
    { label: messages.navigation.home, href: homePath },
    {
      label: messages.navigation.experience,
      href: `${homePath}#experience`,
    },
    {
      label: messages.navigation.work,
      href: getLocalizedPath(locale, "/work/"),
    },
    {
      label: messages.navigation.interests,
      href: getLocalizedPath(locale, "/interests/"),
    },
    { label: messages.navigation.education, href: `${homePath}#education` },
    { label: messages.navigation.skills, href: `${homePath}#skills` },
    { label: messages.navigation.contact, href: `${homePath}#contact` },
  ];

  return (
    <nav aria-label={messages.navigation.menu}>
      <ul className="flex flex-col gap-1 lg:flex-row lg:items-center">
        {items.map(({ label, href }) => {
          const isCurrent = href.endsWith("/") && currentPath === href;
          return (
            <li key={href}>
              <a
                href={href}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-full px-3 text-sm text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]",
                  isCurrent && "bg-[var(--surface)] text-[var(--foreground)]",
                )}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function SiteControls({
  locale,
  alternateLocalePath,
  currentPath,
}: SiteControlsProps) {
  const messages = getMessages(locale);

  return (
    <>
      <div className="hidden flex-1 items-center justify-end gap-2 lg:flex">
        <Navigation locale={locale} currentPath={currentPath} />
        <a
          href={alternateLocalePath}
          className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
        >
          <Languages aria-hidden="true" size={18} />
          {messages.actions.switchLanguage}
        </a>
        <ThemeMenu locale={locale} />
        <ResumeLinks locale={locale} />
      </div>

      <div className="ml-auto flex items-center gap-2 lg:hidden">
        <ThemeMenu locale={locale} />
        <Dialog.Root>
          <Dialog.Trigger asChild>
            <Button variant="icon" aria-label={messages.navigation.menu}>
              <Menu aria-hidden="true" size={20} />
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-black/35 backdrop-blur-sm" />
            <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(90vw,24rem)] flex-col gap-6 border-l border-[var(--border)] bg-[var(--background)] p-6 shadow-2xl focus:outline-none">
              <div className="flex items-center justify-between">
                <Dialog.Title className="text-lg font-semibold">
                  {messages.siteName}
                </Dialog.Title>
                <Dialog.Close asChild>
                  <Button
                    variant="icon"
                    aria-label={messages.navigation.closeMenu}
                  >
                    <X aria-hidden="true" size={20} />
                  </Button>
                </Dialog.Close>
              </div>
              <Navigation locale={locale} currentPath={currentPath} />
              <a
                href={alternateLocalePath}
                className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
              >
                <Languages aria-hidden="true" size={18} />
                {messages.actions.switchLanguage}
              </a>
              <ResumeLinks locale={locale} />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </>
  );
}
