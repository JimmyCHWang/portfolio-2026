import * as Dialog from "@radix-ui/react-dialog";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  Check,
  ChevronDown,
  Languages,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useState, useSyncExternalStore } from "react";

import { Button } from "@/components/ui/Button";
import { getLocalizedPath, getMessages, type Locale } from "@/lib/i18n";
import {
  parseTheme,
  themeOptions,
  themeStorageKey,
  type Theme,
} from "@/lib/theme";
import { cn } from "@/lib/utils";

interface SiteControlsProps {
  locale: Locale;
  alternateLocalePath: string;
  currentPath: string;
}

const themeIcons = {
  light: Sun,
  dark: Moon,
};

const themeChangeEvent = "portfolio-theme-change";

function subscribeToTheme(callback: () => void): () => void {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== themeStorageKey) return;

    const theme = parseTheme(event.newValue);
    if (theme) {
      document.documentElement.dataset.theme = theme;
      callback();
    }
  };

  window.addEventListener("storage", onStorage);
  window.addEventListener(themeChangeEvent, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(themeChangeEvent, callback);
  };
}

function getThemeSnapshot(): Theme {
  return parseTheme(document.documentElement.dataset.theme) ?? "light";
}

function getServerThemeSnapshot(): Theme {
  return "light";
}

function ResumeButton({ locale }: { locale: Locale }) {
  const { actions, navigation } = getMessages(locale);
  const labels = { zh: actions.resumeZh, en: actions.resumeEn };
  const alternate = locale === "zh" ? "en" : "zh";

  return (
    <div className="inline-flex self-start whitespace-nowrap">
      <Button
        asChild
        variant="outline"
        className="rounded-r-none border-r-0 focus-visible:z-10 @max-4xl:px-2"
      >
        <a
          href={`/assets/resume/resume-${locale}.pdf`}
          hrefLang={locale}
          aria-label={labels[locale]}
        >
          <span className="@max-4xl:hidden">{labels[locale]}</span>
          <span className="hidden @max-4xl:inline">{navigation.resume}</span>
        </a>
      </Button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <Button
            variant="icon"
            className="rounded-l-none data-[state=open]:bg-[var(--surface-strong)]"
            aria-label={actions.resumeLanguage}
          >
            <ChevronDown aria-hidden="true" size={18} />
          </Button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            sideOffset={8}
            collisionPadding={8}
            className="z-50 min-w-40 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl"
          >
            <DropdownMenu.Item asChild>
              <a
                className="flex min-h-11 items-center rounded-xl px-3 text-sm outline-none data-[highlighted]:bg-[var(--surface-strong)]"
                href={`/assets/resume/resume-${alternate}.pdf`}
                hrefLang={alternate}
                lang={alternate}
              >
                {labels[alternate]}
              </a>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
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

  const selectTheme = (value: string) => {
    const nextTheme = parseTheme(value);
    if (!nextTheme) return;

    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // The selection still applies to this page.
    }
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
          <DropdownMenu.RadioGroup value={theme} onValueChange={selectTheme}>
            {themeOptions.map((value) => {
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

function getNavigationItems(locale: Locale) {
  const messages = getMessages(locale);
  const homePath = getLocalizedPath(locale, "/");
  return [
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
    {
      label: messages.navigation.education,
      href: `${homePath}#education`,
      secondary: true,
    },
    {
      label: messages.navigation.skills,
      href: `${homePath}#skills`,
      secondary: true,
    },
    {
      label: messages.navigation.contact,
      href: `${homePath}#contact`,
      secondary: true,
    },
  ];
}

function Navigation({
  locale,
  currentPath,
  onNavigate,
}: Pick<SiteControlsProps, "locale" | "currentPath"> & {
  onNavigate?: () => void;
}) {
  const messages = getMessages(locale);
  return (
    <nav aria-label={messages.navigation.menu}>
      <ul className="flex flex-col gap-1 @max-5xl:gap-0 @2xl:flex-row @2xl:items-center">
        {getNavigationItems(locale).map(({ label, href, secondary }) => {
          const isCurrent = href.endsWith("/") && currentPath === href;
          return (
            <li
              key={href}
              className={secondary ? "@2xl:max-lg:hidden" : undefined}
            >
              <a
                href={href}
                onClick={onNavigate}
                aria-current={isCurrent ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-full px-3 @2xl:px-2 text-sm text-[var(--muted-foreground)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]",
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

function OverflowMenu({ locale }: { locale: Locale }) {
  const { navigation } = getMessages(locale);
  const secondary = getNavigationItems(locale).filter((item) => item.secondary);
  const renderItem = ({ label, href }: { label: string; href: string }) => (
    <DropdownMenu.Item asChild key={href}>
      <a
        className="flex min-h-11 items-center rounded-xl px-3 text-sm outline-none data-[highlighted]:bg-[var(--surface-strong)]"
        href={href}
      >
        {label}
      </a>
    </DropdownMenu.Item>
  );

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <Button
          variant="icon"
          aria-label={navigation.more}
          className="hidden md:inline-flex lg:hidden"
        >
          <Menu aria-hidden="true" size={20} />
        </Button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-48 overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl"
        >
          {secondary.map(renderItem)}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

export function SiteControls({
  locale,
  alternateLocalePath,
  currentPath,
}: SiteControlsProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const messages = getMessages(locale);

  return (
    <div className="ml-auto flex items-center gap-2 @max-4xl:gap-1">
      <div className="hidden items-center gap-2 whitespace-nowrap md:flex">
        <Navigation locale={locale} currentPath={currentPath} />
        <a
          href={alternateLocalePath}
          aria-label={messages.actions.switchLanguage}
          title={messages.actions.switchLanguage}
          className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full @min-[68rem]:px-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
        >
          <Languages aria-hidden="true" size={18} />
          <span className="hidden @min-[68rem]:inline">
            {messages.actions.switchLanguage}
          </span>
        </a>
      </div>
      <ThemeMenu locale={locale} />
      <div className="hidden md:flex">
        <ResumeButton locale={locale} />
      </div>
      <OverflowMenu locale={locale} />
      <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Dialog.Trigger asChild>
          <Button
            variant="icon"
            aria-label={messages.navigation.menu}
            className="md:hidden"
          >
            <Menu aria-hidden="true" size={20} />
          </Button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-black/35 backdrop-blur-sm" />
          <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[min(90vw,24rem)] flex-col gap-6 overflow-y-auto border-l border-[var(--border)] bg-[var(--background)] p-6 shadow-2xl focus:outline-none">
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
            <Navigation
              locale={locale}
              currentPath={currentPath}
              onNavigate={() => setMenuOpen(false)}
            />
            <a
              href={alternateLocalePath}
              className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus)]"
            >
              <Languages aria-hidden="true" size={18} />
              {messages.actions.switchLanguage}
            </a>
            <ResumeButton locale={locale} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
