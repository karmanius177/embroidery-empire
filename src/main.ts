import './styles/main.css';
import {
  submitEmbroideryLead,
  type EmbroideryLeadPayload,
  type Locale,
} from './config/formEndpoint';
import { TRANSLATIONS, type TranslationBundle } from './i18n/translations';
import { initAccessibleFormValidation } from './utils/formAccessibility';
import { initPhoneInput, normalizePhone } from './utils/phoneMask';
import type { ThreeAtelierWorld } from './webgl/ThreeAtelierWorld';

const STORAGE_LANG_KEY = 'imperia_vyshyvky_lang';
const STORAGE_THEME_KEY = 'imperia_vyshyvky_theme';
const SUPPORTED_LOCALES: Locale[] = ['uk', 'ru', 'en'];
type ThemePreference = 'system' | 'light' | 'dark';
const SUPPORTED_THEMES: ThemePreference[] = ['system', 'light', 'dark'];

const SOCIAL_CHANNELS = [
  {
    name: 'Telegram',
    href: 'https://t.me/+380965084889',
    external: true,
    hoverClass: 'hover:text-[#229ed9]',
    svgPath:
      'M21.2 4.6 2.9 11.7c-1.2.5-1.2 1.2-.2 1.5l4.7 1.5 10.9-6.9c.5-.3 1-.1.6.2l-8.8 8-.3 4.8c.5 0 .7-.2 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.8-.8l3.2-15.1c.3-1.3-.5-1.9-1.9-1.1Z',
  },
  {
    name: 'WhatsApp',
    href: 'https://wa.me/+380965084889',
    external: true,
    hoverClass: 'hover:text-[#1fa855]',
    svgPath:
      'M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3a8.2 8.2 0 1 1 6.9 3.8Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4 0-.5.2-.7l.4-.5.2-.4c.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3a2.9 2.9 0 0 0-.9 2.2c0 1.3.9 2.5 1.1 2.7a9.7 9.7 0 0 0 3.7 3.3c1.4.6 1.9.6 2.6.5.4-.1 1.5-.6 1.7-1.2s.2-1.1.1-1.2-.2-.2-.4-.3Z',
  },
  {
    name: 'Viber',
    href: 'viber://chat?number=%2B380965084889',
    external: false,
    hoverClass: 'hover:text-[#7360f2]',
    svgPath:
      'M11.4 2C6.4 2 2.5 5.4 2.5 10c0 2.5 1.1 4.8 3 6.3v3.5c0 .4.5.6.8.4l2.9-2c.7.2 1.5.3 2.2.3 5 0 8.9-3.4 8.9-8.5S16.4 2 11.4 2Zm.2 1.8c4 0 7.1 2.7 7.1 6.2 0 3.6-3.1 6.7-7.1 6.7-.8 0-1.5-.1-2.3-.3l-.4-.1-1.7 1.2v-2.1l-.3-.3C5.2 14 4.3 12.1 4.3 10c0-3.5 3.2-6.2 7.3-6.2Zm-.1 1.6a.5.5 0 0 0 0 1c2.2 0 3.9 1.6 4 3.8a.5.5 0 0 0 1 0c0-2.7-2.2-4.8-5-4.8Zm0 1.8a.5.5 0 0 0 0 1c1.2 0 2.1.9 2.2 2a.5.5 0 0 0 1 0c0-1.7-1.4-3-3.2-3Zm-2.5.4c-.4 0-.9.3-1.2.7-.3.4-.4.9-.2 1.5.6 1.7 2.4 3.5 4.2 4.2.6.2 1.1.1 1.5-.2.4-.3.7-.8.7-1.2 0-.3-.2-.5-.4-.6l-1.3-.7c-.3-.2-.6-.1-.8.1l-.4.4c-.1.1-.3.2-.5.1-.9-.4-1.6-1.1-2-2-.1-.2 0-.4.1-.5l.4-.4c.2-.2.3-.5.1-.8l-.7-1.3c-.1-.2-.3-.4-.5-.3Z',
  },
] as const;

type SocialStackVariant = 'header' | 'hero' | 'banner' | 'surface' | 'dialog';

const SOCIAL_STACK_STYLES: Record<
  SocialStackVariant,
  { group: string; btn: string; iconSize: number }
> = {
  header: {
    group:
      'hidden min-[56rem]:inline-flex shrink-0 items-center overflow-hidden rounded-full border border-[rgba(247,244,238,0.22)] bg-[rgba(247,244,238,0.08)] text-[#f7f4ee] divide-x divide-[rgba(247,244,238,0.18)] group-[.is-over-sheet]/header:border-line group-[.is-over-sheet]/header:bg-surface group-[.is-over-sheet]/header:text-ink group-[.is-over-sheet]/header:divide-line',
    btn: 'inline-flex h-[2.3rem] w-[2.35rem] min-h-[2.3rem] min-w-[2.35rem] items-center justify-center transition-[background-color,color] duration-150 hover:bg-[rgba(247,244,238,0.14)] group-[.is-over-sheet]/header:hover:bg-surface-muted',
    iconSize: 15,
  },
  hero: {
    group:
      'inline-flex shrink-0 items-center overflow-hidden rounded-full border border-line-strong bg-surface text-ink divide-x divide-line-strong',
    btn: 'inline-flex h-[3.1rem] w-[2.95rem] min-h-[3.1rem] min-w-[2.95rem] items-center justify-center transition-[background-color,color] duration-150 hover:bg-surface-muted max-[44rem]:h-[2.7rem] max-[44rem]:w-[2.55rem] max-[44rem]:min-h-[2.7rem] max-[44rem]:min-w-[2.55rem]',
    iconSize: 17,
  },
  banner: {
    group:
      'inline-flex shrink-0 items-center overflow-hidden rounded-full border border-[rgba(243,239,232,0.28)] bg-[rgba(243,239,232,0.06)] text-[#f3efe8] divide-x divide-[rgba(243,239,232,0.22)]',
    btn: 'inline-flex h-[3.1rem] w-[2.9rem] min-h-[3.1rem] min-w-[2.9rem] items-center justify-center transition-[background-color,color] duration-150 hover:bg-[rgba(243,239,232,0.12)] max-[44rem]:h-[2.7rem] max-[44rem]:w-[2.5rem] max-[44rem]:min-h-[2.7rem] max-[44rem]:min-w-[2.5rem]',
    iconSize: 17,
  },
  surface: {
    group:
      'inline-flex shrink-0 items-center overflow-hidden rounded-full border border-line-strong bg-surface text-ink divide-x divide-line-strong',
    btn: 'inline-flex h-[2.85rem] w-[2.85rem] min-h-[2.85rem] min-w-[2.85rem] items-center justify-center transition-[background-color,color] duration-150 hover:bg-surface-muted max-[30rem]:h-[2.65rem] max-[30rem]:w-[2.5rem] max-[30rem]:min-h-[2.65rem] max-[30rem]:min-w-[2.5rem]',
    iconSize: 17,
  },
  dialog: {
    group:
      'inline-flex shrink-0 items-center overflow-hidden rounded-full border border-line-strong bg-surface text-ink divide-x divide-line-strong',
    btn: 'inline-flex h-[2.55rem] w-[2.6rem] min-h-[2.55rem] min-w-[2.6rem] items-center justify-center transition-[background-color,color] duration-150 hover:bg-surface-muted',
    iconSize: 16,
  },
};

const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || 'https://www.imperia-vyshyvky.com.ua/'
).replace(/\/?$/, '/');

const CLIENT_LOGOS = [
  { name: 'Укрзалізниця', src: '/images/clients/01-uz.png', w: 226, h: 98 },
  { name: 'ФК Металіст 1925', src: '/images/clients/02-metalist-1925.png', w: 94, h: 112 },
  { name: 'КОЛО.ТБ', src: '/images/clients/03-kolo-tv.png', w: 218, h: 76 },
  { name: 'PromoRepublic', src: '/images/clients/04-promorepublic.png', w: 198, h: 80 },
  { name: 'Національний комітет ВГО', src: '/images/clients/05-nk-vgo.png', w: 90, h: 112 },
  { name: 'Cosmonova | Net', src: '/images/clients/06-cosmonova.png', w: 220, h: 46 },
  { name: 'Sayana Bali Spa', src: '/images/clients/07-sayana.png', w: 216, h: 90 },
  { name: 'FBN Україна', src: '/images/clients/08-fbn.png', w: 222, h: 92 },
  { name: 'Legion Building', src: '/images/clients/09-legion-building.png', w: 130, h: 112 },
  { name: 'Граніт Служба Охорони', src: '/images/clients/10-granit.png', w: 93, h: 112 },
  { name: 'ITIS', src: '/images/clients/11-itis.png', w: 196, h: 96 },
  { name: 'РегіонБуд', src: '/images/clients/12-regionbud.png', w: 224, h: 106 },
  { name: 'Broshisha Hookah Store', src: '/images/clients/13-broshisha.png', w: 113, h: 112 },
  { name: 'Bobath Center', src: '/images/clients/14-bobath.png', w: 207, h: 112 },
  { name: 'MD Fashion', src: '/images/clients/15-md-fashion.png', w: 186, h: 72 },
] as const;

function detectInitialTheme(): ThemePreference {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved && SUPPORTED_THEMES.includes(saved as ThemePreference)) {
      return saved as ThemePreference;
    }
  } catch {
    // Ignore storage restrictions
  }
  return 'system';
}

function detectInitialLocale(): Locale {
  const fromPath = window.location.pathname.match(/\/(ru|en)\/?$/)?.[1];
  if (fromPath && SUPPORTED_LOCALES.includes(fromPath as Locale)) {
    return fromPath as Locale;
  }
  const queryLang = new URLSearchParams(window.location.search).get('lang');
  if (queryLang && SUPPORTED_LOCALES.includes(queryLang as Locale)) {
    return queryLang as Locale;
  }
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved && SUPPORTED_LOCALES.includes(saved as Locale)) {
      return saved as Locale;
    }
  } catch {
    // Ignore storage restrictions
  }
  return 'uk';
}

function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
}

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function resolveKey(bundle: TranslationBundle, path: string): string {
  const segments = path.split('.');
  let cursor: unknown = bundle;
  for (const segment of segments) {
    if (cursor && typeof cursor === 'object' && segment in (cursor as Record<string, unknown>)) {
      cursor = (cursor as Record<string, unknown>)[segment];
    } else {
      return '';
    }
  }
  return typeof cursor === 'string' ? cursor : '';
}

let supportsDisplayTransition: boolean | undefined;

function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  void getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayerDialog(dialog: HTMLDialogElement): Promise<void> {
  if (!dialog.open) return;
  if (!supportsTopLayerExit()) {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => window.setTimeout(r, 400)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

class EmbroideryEmpireApp {
  private locale: Locale = detectInitialLocale();
  private theme: ThemePreference = detectInitialTheme();
  private world: ThreeAtelierWorld | null = null;
  private quoteDialog: HTMLDialogElement | null = null;
  private activeBeat = 0;
  private activeReviewIdx = 0;
  private programmaticReviewScrollUntil = 0;
  private selectedServiceId: string | undefined;
  private selectedFile: File | null = null;
  private selectedFileThumbUrl: string | null = null;

  public init(): void {
    const stageEl = document.getElementById('three-stage');
    // Only load Three.js WebGL on fine-pointer (mouse) devices; touch devices use the instant CSS backdrop
    if (stageEl && window.matchMedia('(pointer: fine)').matches) {
      void import('./webgl/ThreeAtelierWorld').then(({ ThreeAtelierWorld: WorldCtor }) => {
        this.world = new WorldCtor(stageEl);
        this.world.setThemeMode(this.resolveIsDarkTheme());
      });
    }

    this.renderSocialStacks();
    this.bindContactTracking();
    this.bindThemeSwitcher();
    this.bindQuoteDialog();
    this.bindLanguageAndRuler();
    this.bindReviewsSlider();
    this.renderClientsMarquee();
    this.bindScrollChoreography();
    this.bindForm();
    this.applyTheme(this.theme);
    this.applyLocale(this.locale, false);
  }

  private bindContactTracking(): void {
    document.addEventListener('click', (e) => {
      const link = (e.target as Element | null)?.closest('a');
      const href = link?.href ?? '';
      if (/^(tel:|viber:|https:\/\/(t|wa)\.me)/.test(href)) {
        const gtagFn = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
        gtagFn?.('event', 'contact_click', { link_url: href });
      }
    });
  }

  private renderSocialStacks(): void {
    document.querySelectorAll<HTMLElement>('[data-social-stack]').forEach((slot) => {
      const variant = (slot.dataset.socialStack as SocialStackVariant) || 'surface';
      const cfg = SOCIAL_STACK_STYLES[variant] ?? SOCIAL_STACK_STYLES.surface;
      slot.className = cfg.group;
      slot.setAttribute('role', 'group');
      slot.setAttribute('aria-label', 'Telegram, WhatsApp, Viber');
      slot.innerHTML = SOCIAL_CHANNELS.map(
        (ch) => `
          <a
            href="${ch.href}"
            ${ch.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
            class="${cfg.btn} ${ch.hoverClass}"
            aria-label="${ch.name}"
            title="${ch.name}"
          >
            <svg viewBox="0 0 24 24" width="${cfg.iconSize}" height="${cfg.iconSize}" fill="currentColor" aria-hidden="true">
              <path d="${ch.svgPath}" />
            </svg>
          </a>`,
      ).join('');
    });

    this.bindDockSocialMenu();
  }

  private bindDockSocialMenu(): void {
    const dropdown = document.getElementById('dock-social-dropdown');
    const trigger = document.getElementById('dock-social-trigger') as HTMLButtonElement | null;
    const menu = document.getElementById('dock-social-menu');
    if (!dropdown || !trigger || !menu) return;

    menu.innerHTML = SOCIAL_CHANNELS.map(
      (ch) => `
        <a
          href="${ch.href}"
          ${ch.external ? 'target="_blank" rel="noopener noreferrer"' : ''}
          class="inline-flex size-10 min-h-10 min-w-10 items-center justify-center rounded-full text-[#f3efe8] transition-[background-color,color] duration-150 hover:bg-[rgba(243,239,232,0.12)] ${ch.hoverClass}"
          aria-label="${ch.name}"
          title="${ch.name}"
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
            <path d="${ch.svgPath}" />
          </svg>
        </a>`,
    ).join('');

    const close = (): void => {
      if (menu.hidden) return;
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
    };

    trigger.addEventListener('click', () => {
      const nextOpen = menu.hidden;
      this.closeHeaderMenus();
      menu.hidden = !nextOpen;
      trigger.setAttribute('aria-expanded', String(nextOpen));
    });

    menu.addEventListener('click', () => close());

    document.addEventListener('pointerdown', (e) => {
      if (!dropdown.contains(e.target as Node)) close();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        close();
        trigger.focus();
      }
    });
  }

  private resolveIsDarkTheme(): boolean {
    return (
      this.theme === 'dark' ||
      (this.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches)
    );
  }

  private applyTheme(nextTheme: ThemePreference): void {
    this.theme = nextTheme;
    if (nextTheme === 'system') {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = nextTheme;
    }

    try {
      localStorage.setItem(STORAGE_THEME_KEY, nextTheme);
    } catch {
      // Ignore private storage errors
    }

    document.querySelectorAll<HTMLButtonElement>('[data-theme-opt]').forEach((btn) => {
      const active = btn.dataset.themeOpt === nextTheme;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    document.querySelectorAll<SVGElement>('[data-theme-icon]').forEach((icon) => {
      icon.toggleAttribute('hidden', icon.dataset.themeIcon !== nextTheme);
    });

    const themeTrigger = document.getElementById('theme-trigger');
    const activeOpt = document.querySelector<HTMLButtonElement>(`[data-theme-opt="${nextTheme}"]`);
    if (themeTrigger && activeOpt) {
      const label = activeOpt.getAttribute('aria-label');
      if (label) themeTrigger.title = label;
    }

    const isDark = this.resolveIsDarkTheme();
    this.world?.setThemeMode(isDark);
    document
      .getElementById('meta-theme-color')
      ?.setAttribute('content', isDark ? '#121110' : '#f4f1ea');
  }

  private closeHeaderMenus(except?: 'theme' | 'lang'): void {
    const menus: Array<{ id: 'theme' | 'lang'; triggerId: string; menuId: string }> = [
      { id: 'theme', triggerId: 'theme-trigger', menuId: 'theme-menu' },
      { id: 'lang', triggerId: 'lang-trigger', menuId: 'lang-menu' },
    ];
    for (const item of menus) {
      if (item.id === except) continue;
      const menu = document.getElementById(item.menuId);
      const trigger = document.getElementById(item.triggerId);
      if (menu && !menu.hidden) {
        menu.hidden = true;
        trigger?.setAttribute('aria-expanded', 'false');
      }
    }
  }

  private bindThemeSwitcher(): void {
    const dropdown = document.getElementById('theme-dropdown');
    const trigger = document.getElementById('theme-trigger') as HTMLButtonElement | null;
    const menu = document.getElementById('theme-menu');

    trigger?.addEventListener('click', () => {
      if (!menu) return;
      const nextOpen = menu.hidden;
      this.closeHeaderMenus(nextOpen ? 'theme' : undefined);
      menu.hidden = !nextOpen;
      trigger.setAttribute('aria-expanded', String(nextOpen));
    });

    document.querySelectorAll<HTMLButtonElement>('[data-theme-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.themeOpt as ThemePreference | undefined;
        this.closeHeaderMenus();
        if (next && SUPPORTED_THEMES.includes(next)) {
          this.applyTheme(next);
        }
      });
    });

    document.addEventListener('pointerdown', (e) => {
      if (dropdown && !dropdown.contains(e.target as Node) && menu && !menu.hidden) {
        this.closeHeaderMenus('lang');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu && !menu.hidden) {
        this.closeHeaderMenus('lang');
        trigger?.focus();
      }
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (this.theme === 'system') {
        this.applyTheme('system');
      }
    });
  }

  private applyLocale(nextLocale: Locale, animate = true): void {
    const updateDom = (): void => {
      this.locale = nextLocale;
      const t = TRANSLATIONS[nextLocale];

      this.updateSeoAndSchema(nextLocale, t);

      if (animate) {
        try {
          localStorage.setItem(STORAGE_LANG_KEY, nextLocale);
        } catch {
          // Ignore private storage errors
        }

        const url = new URL(window.location.href);
        if (nextLocale === 'uk') {
          url.searchParams.delete('lang');
        } else {
          url.searchParams.set('lang', nextLocale);
        }
        window.history.replaceState({}, '', url);
      }

      const LOCALE_CODES: Record<Locale, string> = { uk: 'УКР', ru: 'РУС', en: 'ENG' };
      const langCurrentCode = document.getElementById('lang-current-code');
      if (langCurrentCode) langCurrentCode.textContent = LOCALE_CODES[nextLocale];
      document.querySelectorAll<HTMLElement>('[data-lang-opt]').forEach((el) => {
        const isActive = el.dataset.langOpt === nextLocale;
        el.classList.toggle('is-active', isActive);
        el.setAttribute('aria-current', isActive ? 'page' : 'false');
      });

      const brandName = document.getElementById('header-brand-name');
      if (brandName) brandName.textContent = t.brandName;

      document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
        const key = el.dataset.i18n;
        if (!key) return;
        const val = resolveKey(t, key);
        if (val) el.textContent = val;
      });

      document.querySelectorAll<HTMLElement>('[data-i18n-placeholder]').forEach((el) => {
        const key = el.dataset.i18nPlaceholder;
        if (!key) return;
        const val = resolveKey(t, key);
        if (val && (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement)) {
          el.placeholder = val;
        }
      });

      document.querySelectorAll<HTMLElement>('[data-i18n-aria]').forEach((el) => {
        const key = el.dataset.i18nAria;
        if (!key) return;
        const val = resolveKey(t, key);
        if (val) {
          el.setAttribute('aria-label', val);
          if (el.hasAttribute('title')) {
            el.setAttribute('title', val);
          }
        }
      });

      const themeTrigger = document.getElementById('theme-trigger');
      const activeThemeOpt = document.querySelector<HTMLButtonElement>(
        `[data-theme-opt="${this.theme}"]`,
      );
      if (themeTrigger && activeThemeOpt) {
        const label = activeThemeOpt.getAttribute('aria-label');
        if (label) themeTrigger.title = label;
      }

      this.renderHeroTrustStrip(t);
      this.renderDeliverables(t);
      this.renderProcessSteps(t);
      this.renderPortfolio(t);
      this.renderProofMetrics(t);
      this.renderReviews(t);
      this.renderFaq(t);
      this.syncBeatTelemetry(this.activeBeat);
    };

    const docWithVt = document as Document & { startViewTransition?: (cb: () => void) => void };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (animate && !reduced && typeof docWithVt.startViewTransition === 'function') {
      docWithVt.startViewTransition(updateDom);
    } else {
      updateDom();
    }
  }

  private updateSeoAndSchema(locale: Locale, t: TranslationBundle): void {
    document.documentElement.lang = locale;
    document.title = t.meta.title;

    const canonicalUrl = locale === 'uk' ? SITE_URL : `${SITE_URL}${locale}/`;

    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
    document.getElementById('seo-canonical')?.setAttribute('href', canonicalUrl);
    document.getElementById('og-title')?.setAttribute('content', t.meta.title);
    document.getElementById('og-desc')?.setAttribute('content', t.meta.description);
    document.getElementById('og-url')?.setAttribute('content', canonicalUrl);
    document.getElementById('og-locale')?.setAttribute('content', t.meta.ogLocale);
    document.getElementById('tw-title')?.setAttribute('content', t.meta.title);
    document.getElementById('tw-desc')?.setAttribute('content', t.meta.description);

    const schemaEl = document.getElementById('schema-ld-json');
    if (schemaEl) {
      schemaEl.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'LocalBusiness',
            '@id': `${SITE_URL}#localbusiness`,
            name: t.brandName,
            alternateName: ['Імперія Вишивки', 'Империя Вышивки', 'Embroidery Empire'],
            url: canonicalUrl,
            logo: `${SITE_URL}brand/logo-site.svg`,
            image: `${SITE_URL}og-preview.jpg`,
            telephone: '+380965084889',
            priceRange: '$$',
            areaServed: 'UA',
            hasMap: 'https://maps.app.goo.gl/BtSeLofKqvgFSA7s9?g_st=it',
            sameAs: ['https://maps.app.goo.gl/BtSeLofKqvgFSA7s9?g_st=it'],
            geo: {
              '@type': 'GeoCoordinates',
              latitude: 50.5435,
              longitude: 30.2219,
            },
            openingHoursSpecification: {
              '@type': 'OpeningHoursSpecification',
              dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
              opens: '09:30',
              closes: '19:00',
            },
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'вулиця Тарасівська, 32',
              addressLocality: 'Bucha',
              addressRegion: 'Kyiv Oblast',
              postalCode: '08292',
              addressCountry: 'UA',
            },
          },
          {
            '@type': 'FAQPage',
            mainEntity: t.faq.items.map((item) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
          },
        ],
      });
    }
  }

  private bindQuoteDialog(): void {
    const dialog = document.getElementById('quote-dialog') as HTMLDialogElement | null;
    if (!dialog) return;
    this.quoteDialog = dialog;

    document.querySelectorAll<HTMLElement>('[data-open-quote-modal]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        this.openQuoteModal();
      });
    });

    document.getElementById('quote-dialog-close')?.addEventListener('click', () => {
      void closeTopLayerDialog(dialog);
    });

    dialog.addEventListener('cancel', (event) => {
      if (!supportsTopLayerExit()) {
        event.preventDefault();
        void closeTopLayerDialog(dialog);
      }
    });

    dialog.addEventListener('close', () => {
      dialog.returnValue = '';
      const successPanel = document.getElementById('form-success-panel');
      const form = document.getElementById('embroidery-lead-form') as HTMLFormElement | null;
      if (successPanel && !successPanel.hidden && form) {
        successPanel.hidden = true;
        form.reset();
        this.clearSelectedFile();
        form.hidden = false;
      }
    });

    // Safari fallback for closedby="any" light dismiss (requires press + release outside bounds)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent): boolean => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
        );
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e)) {
          void closeTopLayerDialog(dialog);
        }
      });
    }
  }

  private openQuoteModal(serviceId?: string, serviceLabel?: string): void {
    this.selectedServiceId = serviceId;
    const subtitleEl = document.getElementById('quote-dialog-subtitle');
    if (subtitleEl) {
      subtitleEl.textContent = serviceLabel || TRANSLATIONS[this.locale].form.subtitle;
    }
    const dialog = this.quoteDialog;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  private selectServiceAndScrollToForm(serviceId: string, serviceLabel?: string): void {
    this.openQuoteModal(serviceId, serviceLabel);
  }

  private renderHeroTrustStrip(t: TranslationBundle): void {
    const strip = document.getElementById('hero-trust-strip');
    if (!strip) return;
    strip.innerHTML = t.scene.beat1.trustStrip
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join('');
  }

  private renderDeliverables(t: TranslationBundle): void {
    const grid = document.getElementById('deliverable-grid');
    if (!grid) return;

    grid.innerHTML = t.scene.beat2.items
      .map(
        (item) => `
        <button
          type="button"
          class="flex appearance-none items-center justify-between gap-4 border-0 border-t border-line bg-transparent px-1 py-[0.9rem] text-start text-ink cursor-pointer transition-[padding-inline-start,color] duration-200 ease-expo hover:ps-[0.45rem] hover:text-accent"
          data-select-srv="${escapeHtml(item.serviceId)}"
        >
          <div>
            <strong class="block font-display text-[1.25rem] font-semibold leading-[1.15]">${escapeHtml(item.title)}</strong>
            <span class="mt-[0.15rem] block text-[0.82rem] text-ink-muted">${escapeHtml(item.meta)}</span>
          </div>
          <span class="font-mono text-[0.8rem]">+</span>
        </button>`,
      )
      .join('');

    grid.querySelectorAll<HTMLButtonElement>('[data-select-srv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.selectSrv;
        const label = btn.querySelector('strong')?.textContent?.trim();
        if (id) this.selectServiceAndScrollToForm(id, label);
      });
    });
  }

  private renderProcessSteps(t: TranslationBundle): void {
    const list = document.getElementById('process-list');
    if (!list) return;
    list.innerHTML = t.scene.beat3.steps
      .map(
        (step) => `
        <li class="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 border-t border-line py-3">
          <span class="pt-[0.2rem] font-mono text-[0.76rem] text-accent">${escapeHtml(step.num)}</span>
          <div>
            <strong class="mb-[0.15rem] block text-[0.96rem] font-semibold">${escapeHtml(step.title)}</strong>
            <p class="m-0 text-[0.84rem] leading-[1.45] text-ink-muted">${escapeHtml(step.desc)}</p>
          </div>
        </li>`,
      )
      .join('');
  }

  private renderPortfolio(t: TranslationBundle): void {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;
    grid.innerHTML = t.portfolio.items
      .map((item) => {
        const src640 = assetUrl(item.image);
        const src400 = assetUrl(item.image.replace(/\.jpg$/, '-400w.jpg'));
        return `
        <figure class="group/card m-0 flex flex-col gap-[0.85rem]">
          <div class="aspect-[4/3] overflow-hidden rounded-[6px] border border-line bg-surface">
            <img
              src="${escapeHtml(src640)}"
              srcset="${escapeHtml(src400)} 400w, ${escapeHtml(src640)} 640w"
              sizes="(min-width: 68rem) 380px, (min-width: 44rem) 46vw, 94vw"
              alt="${escapeHtml(item.alt)}"
              width="640"
              height="480"
              loading="lazy"
              decoding="async"
              class="block size-full object-cover object-[center_22%] transition-transform duration-500 ease-expo group-hover/card:scale-[1.03]"
            />
          </div>
          <figcaption class="flex flex-1 flex-col justify-between gap-2">
            <div>
              <h3 class="mb-1 font-display text-[1.32rem] font-semibold">${escapeHtml(item.title)}</h3>
              <p class="m-0 text-[0.86rem] leading-[1.5] text-ink-muted">${escapeHtml(item.description)}</p>
            </div>
            <button
              type="button"
              class="mt-1 inline-flex w-fit cursor-pointer items-center gap-1 border-0 bg-transparent p-0 text-[0.84rem] font-semibold text-accent underline-offset-4 hover:underline"
              data-portfolio-quote="${escapeHtml(item.title)}"
            >
              ${escapeHtml(t.portfolio.itemCta)} →
            </button>
          </figcaption>
        </figure>`;
      })
      .join('');

    grid.querySelectorAll<HTMLButtonElement>('[data-portfolio-quote]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const workTitle = btn.dataset.portfolioQuote;
        this.openQuoteModal(workTitle, workTitle);
      });
    });
  }

  private renderProofMetrics(t: TranslationBundle): void {
    const container = document.getElementById('proof-metrics');
    if (!container) return;
    container.innerHTML = t.proof.metrics
      .map(
        (m) => `
        <div>
          <strong class="mb-[0.45rem] block font-display text-[clamp(1.85rem,1.3rem+1.8vw,2.75rem)] font-medium leading-[1.05] text-ink">${escapeHtml(m.value)}</strong>
          <p class="m-0 text-[0.88rem] leading-[1.5] text-ink-muted">${escapeHtml(m.label)}</p>
        </div>`,
      )
      .join('');
  }

  private bindReviewsSlider(): void {
    const track = document.getElementById('reviews-grid');
    if (!track) return;

    const stepSlide = (delta: number): void => {
      const total = TRANSLATIONS[this.locale].reviews.items.length;
      if (total === 0) return;
      const next = (this.activeReviewIdx + delta + total) % total;
      this.scrollToReview(next);
    };

    document.getElementById('reviews-prev')?.addEventListener('click', () => stepSlide(-1));
    document.getElementById('reviews-next')?.addEventListener('click', () => stepSlide(1));

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepSlide(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepSlide(-1);
      }
    });

    let rafPending = false;
    track.addEventListener(
      'scroll',
      () => {
        if (performance.now() < this.programmaticReviewScrollUntil) return;
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          rafPending = false;
          const cards = track.querySelectorAll<HTMLElement>('.review-card');
          if (!cards.length) return;
          const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
          let nearestIdx = 0;
          if (track.scrollLeft <= 4) {
            nearestIdx = 0;
          } else if (maxScroll > 0 && track.scrollLeft >= maxScroll - 4) {
            nearestIdx = cards.length - 1;
          } else {
            const viewCenter = track.scrollLeft + track.clientWidth * 0.5;
            let minDist = Number.POSITIVE_INFINITY;
            cards.forEach((card, idx) => {
              const cardCenter = card.offsetLeft + card.offsetWidth * 0.5;
              const dist = Math.abs(cardCenter - viewCenter);
              if (dist < minDist) {
                minDist = dist;
                nearestIdx = idx;
              }
            });
          }
          if (nearestIdx !== this.activeReviewIdx) {
            this.activeReviewIdx = nearestIdx;
            this.syncReviewSliderUi(cards.length);
          }
        });
      },
      { passive: true },
    );
  }

  private scrollToReview(idx: number): void {
    const track = document.getElementById('reviews-grid');
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>('.review-card');
    const target = cards[idx];
    if (!target) return;
    this.activeReviewIdx = idx;
    this.programmaticReviewScrollUntil = performance.now() + 500;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const targetLeft =
      idx === cards.length - 1 ? maxScroll : Math.min(maxScroll, target.offsetLeft);
    track.scrollTo({
      left: targetLeft,
      behavior: reduced ? 'auto' : 'smooth',
    });
    this.syncReviewSliderUi(cards.length);
  }

  private syncReviewSliderUi(total: number): void {
    const counter = document.getElementById('reviews-counter');
    if (counter) {
      const cur = String(this.activeReviewIdx + 1).padStart(2, '0');
      const max = String(total).padStart(2, '0');
      counter.textContent = `${cur} / ${max}`;
    }
    document.querySelectorAll<HTMLButtonElement>('#reviews-dots .slider-dot').forEach((dot, i) => {
      const active = i === this.activeReviewIdx;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-current', active ? 'true' : 'false');
    });
  }

  private renderReviews(t: TranslationBundle): void {
    const grid = document.getElementById('reviews-grid');
    if (grid) {
      grid.innerHTML = t.reviews.items
        .map(
          (item) => `
          <blockquote class="review-card m-0 flex flex-[0_0_88%] snap-start flex-col justify-between gap-[1.1rem] rounded-[6px] border border-line bg-surface px-[1.6rem] py-[1.45rem] min-[44rem]:flex-[0_0_min(62%,34rem)] min-[44rem]:px-8 min-[44rem]:py-[1.7rem]">
            <p class="m-0 font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.55rem)] italic leading-[1.38] text-ink">${escapeHtml(item.quote)}</p>
            <footer class="flex items-center justify-between gap-3 border-t border-line pt-[0.9rem] text-[0.8rem] text-ink-muted">
              <span>${escapeHtml(item.context)}</span>
              <time class="font-mono text-[0.8rem]">${escapeHtml(item.time)}</time>
            </footer>
          </blockquote>`,
        )
        .join('');
    }

    const dots = document.getElementById('reviews-dots');
    if (dots) {
      dots.innerHTML = t.reviews.items
        .map(
          (_, idx) => `
          <button
            type="button"
            class="slider-dot ${idx === this.activeReviewIdx ? 'is-active' : ''} group/dot inline-flex size-6 min-h-6 min-w-6 cursor-pointer appearance-none items-center justify-center border-0 bg-transparent p-0"
            aria-label="${String(idx + 1).padStart(2, '0')}"
            aria-current="${idx === this.activeReviewIdx ? 'true' : 'false'}"
            data-review-dot="${idx}"
          >
            <span class="block h-[6px] w-[6px] rounded-full bg-line-strong transition-[width,background-color] duration-200 ease-expo group-[.is-active]/dot:w-[24px] group-[.is-active]/dot:bg-accent"></span>
          </button>`,
        )
        .join('');
      dots.querySelectorAll<HTMLButtonElement>('[data-review-dot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.reviewDot);
          if (Number.isFinite(idx)) this.scrollToReview(idx);
        });
      });
    }

    this.syncReviewSliderUi(t.reviews.items.length);
  }

  private renderClientsMarquee(): void {
    const track = document.getElementById('clients-marquee-track');
    if (!track) return;

    const buildGroup = (isDuplicate: boolean): string =>
      `<ul class="logo-marquee-group m-0 flex list-none items-center gap-4 py-0 pr-4 pl-0" ${isDuplicate ? 'aria-hidden="true"' : ''}>` +
      CLIENT_LOGOS.map(
        (logo) => `
          <li class="flex h-[4.5rem] w-[9.5rem] shrink-0 items-center justify-center rounded-[6px] border border-line bg-logo-card px-4 py-[0.7rem] sm:h-[5.25rem] sm:w-[11.5rem] sm:px-5 sm:py-[0.85rem]">
            <img
              src="${escapeHtml(assetUrl(logo.src))}"
              alt="${escapeHtml(logo.name)}"
              width="${logo.w}"
              height="${logo.h}"
              loading="lazy"
              decoding="async"
              class="block h-auto max-h-full w-auto max-w-full object-contain mix-blend-multiply contrast-[1.08] saturate-[1.06]"
            />
          </li>`,
      ).join('') +
      '</ul>';

    track.innerHTML = buildGroup(false) + buildGroup(true);
  }

  private renderFaq(t: TranslationBundle): void {
    const list = document.getElementById('faq-list');
    if (!list) return;
    list.innerHTML = t.faq.items
      .map(
        (item, idx) => `
        <details class="group/faq border-t border-line" name="imperia-faq" ${idx === 0 ? 'open' : ''}>
          <summary class="flex cursor-pointer list-none items-center justify-between gap-4 py-[1.35rem] text-[clamp(1.02rem,0.96rem+0.25vw,1.15rem)] font-medium transition-colors duration-150 hover:text-accent">
            <span>${escapeHtml(item.q)}</span>
            <span class="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-line-strong transition-[transform,border-color,color] duration-200 ease-expo group-open/faq:rotate-45 group-open/faq:border-accent group-open/faq:text-accent" aria-hidden="true">+</span>
          </summary>
          <div class="max-w-[62ch] pb-[1.35rem] text-[0.94rem] text-ink-muted">${escapeHtml(item.a)}</div>
        </details>`,
      )
      .join('');
  }

  private syncBeatTelemetry(beatIndex: number): void {
    const t = TRANSLATIONS[this.locale];
    const beats = [t.scene.beat1, t.scene.beat2, t.scene.beat3];
    const active = beats[beatIndex] ?? beats[0];
    const k = document.getElementById('telemetry-label');
    const v = document.getElementById('telemetry-value');
    if (k) k.textContent = active.tagLabel;
    if (v) v.textContent = active.tagValue;

    document.querySelectorAll<HTMLButtonElement>('[data-beat-jump]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.beatJump) === beatIndex);
    });
  }

  private bindLanguageAndRuler(): void {
    const dropdown = document.getElementById('lang-dropdown');
    const trigger = document.getElementById('lang-trigger') as HTMLButtonElement | null;
    const menu = document.getElementById('lang-menu');

    const closeMenu = (restoreFocus = false): void => {
      if (!trigger || !menu || menu.hidden) return;
      menu.hidden = true;
      trigger.setAttribute('aria-expanded', 'false');
      if (restoreFocus) trigger.focus();
    };

    const toggleMenu = (): void => {
      if (!trigger || !menu) return;
      const nextOpen = menu.hidden;
      this.closeHeaderMenus(nextOpen ? 'lang' : undefined);
      menu.hidden = !nextOpen;
      trigger.setAttribute('aria-expanded', String(nextOpen));
    };

    trigger?.addEventListener('click', () => {
      toggleMenu();
    });

    document.querySelectorAll<HTMLElement>('[data-lang-opt]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const next = el.dataset.langOpt as Locale | undefined;
        closeMenu();
        if (next && SUPPORTED_LOCALES.includes(next)) {
          try {
            localStorage.setItem(STORAGE_LANG_KEY, next);
          } catch {
            // Ignore private storage errors
          }
          // In dev or single-file preview where /ru/ or /en/ isn't prerendered, switch in-place
          if (import.meta.env.DEV) {
            e.preventDefault();
            if (next !== this.locale) this.applyLocale(next, true);
          }
        }
      });
    });

    const mobileNav = document.getElementById('mobile-nav-menu') as HTMLDetailsElement | null;
    mobileNav?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.open = false;
      });
    });

    document.addEventListener('pointerdown', (e) => {
      if (dropdown && !dropdown.contains(e.target as Node)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menu && !menu.hidden) {
        closeMenu(true);
      }
    });

    document.querySelectorAll<HTMLButtonElement>('[data-beat-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.beatJump);
        const beatEl = document.querySelector<HTMLElement>(`.scroll-beat[data-beat="${idx}"]`);
        beatEl?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  }

  private bindScrollChoreography(): void {
    const runway = document.getElementById('experience');
    const hudHeader = document.querySelector<HTMLElement>('.hud-header');
    const mobileDock = document.querySelector<HTMLElement>('.mobile-dock');
    if (!runway) return;

    let cachedRunwayHeight = runway.offsetHeight;
    let cachedViewportHeight = window.innerHeight;
    let scrollRafPending = false;

    const updateMetrics = (): void => {
      cachedRunwayHeight = runway.offsetHeight;
      cachedViewportHeight = window.innerHeight;
    };

    const runScrollUpdate = (): void => {
      scrollRafPending = false;
      const scrollY = window.scrollY;
      const travel = Math.max(1, cachedRunwayHeight - cachedViewportHeight);
      const progress = Math.min(1, Math.max(0, scrollY / travel));
      const runwayBottom = cachedRunwayHeight - scrollY;

      this.world?.setScrollProgress(progress);
      this.world?.setStageVisible(runwayBottom > -40);

      // Adaptive header backdrop + CTA contrast when scrolled over the lower content sheet
      if (hudHeader) {
        hudHeader.classList.toggle('is-over-sheet', runwayBottom <= 84);
      }

      // Reveal mobile quick-action dock only after scrolling past Beat 01 to avoid duplicate hero CTAs
      if (mobileDock) {
        mobileDock.classList.toggle('is-visible', scrollY > 240);
      }

      const nextBeat = progress < 0.34 ? 0 : progress < 0.7 ? 1 : 2;
      if (nextBeat !== this.activeBeat) {
        this.activeBeat = nextBeat;
        this.syncBeatTelemetry(nextBeat);
      }
    };

    const onScroll = (): void => {
      if (scrollRafPending) return;
      scrollRafPending = true;
      window.requestAnimationFrame(runScrollUpdate);
    };

    const onResize = (): void => {
      updateMetrics();
      onScroll();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    runScrollUpdate();
  }

  private clearSelectedFile(): void {
    this.selectedFile = null;
    if (this.selectedFileThumbUrl) {
      URL.revokeObjectURL(this.selectedFileThumbUrl);
      this.selectedFileThumbUrl = null;
    }
    const fileInput = document.getElementById('lead-file') as HTMLInputElement | null;
    const preview = document.getElementById('lead-file-preview');
    const thumb = document.getElementById('lead-file-thumb') as HTMLImageElement | null;
    const fileError = document.getElementById('lead-file-error');
    if (fileInput) fileInput.value = '';
    if (preview) preview.hidden = true;
    if (thumb) {
      thumb.hidden = true;
      thumb.removeAttribute('src');
    }
    if (fileError) fileError.hidden = true;
  }

  private setSelectedFile(file: File | null): void {
    const MAX_BYTES = 15 * 1024 * 1024;
    const fileError = document.getElementById('lead-file-error');
    if (!file) {
      this.clearSelectedFile();
      return;
    }
    if (file.size > MAX_BYTES) {
      this.clearSelectedFile();
      if (fileError) {
        fileError.textContent = TRANSLATIONS[this.locale].form.fileTooLarge;
        fileError.hidden = false;
      }
      return;
    }

    if (this.selectedFileThumbUrl) {
      URL.revokeObjectURL(this.selectedFileThumbUrl);
      this.selectedFileThumbUrl = null;
    }

    this.selectedFile = file;
    if (fileError) fileError.hidden = true;

    const preview = document.getElementById('lead-file-preview');
    const nameEl = document.getElementById('lead-file-name');
    const sizeEl = document.getElementById('lead-file-size');
    const thumb = document.getElementById('lead-file-thumb') as HTMLImageElement | null;

    if (nameEl) nameEl.textContent = file.name;
    if (sizeEl) {
      const kb = file.size / 1024;
      sizeEl.textContent =
        kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(kb))} KB`;
    }
    if (thumb) {
      if (file.type.startsWith('image/')) {
        this.selectedFileThumbUrl = URL.createObjectURL(file);
        thumb.src = this.selectedFileThumbUrl;
        thumb.alt = file.name;
        thumb.hidden = false;
      } else {
        thumb.hidden = true;
        thumb.removeAttribute('src');
      }
    }
    if (preview) preview.hidden = false;
  }

  private bindForm(): void {
    const form = document.getElementById('embroidery-lead-form') as HTMLFormElement | null;
    if (!form) return;
    initAccessibleFormValidation(form);

    const phoneInput = document.getElementById('lead-phone') as HTMLInputElement | null;
    if (phoneInput) {
      initPhoneInput(phoneInput, () => TRANSLATIONS[this.locale].form.phoneError);
    }

    const dropzone = document.getElementById('lead-dropzone');
    const fileInput = document.getElementById('lead-file') as HTMLInputElement | null;
    const clearFileBtn = document.getElementById('lead-file-clear');

    fileInput?.addEventListener('change', () => {
      this.setSelectedFile(fileInput.files?.[0] ?? null);
    });

    clearFileBtn?.addEventListener('click', () => {
      this.clearSelectedFile();
    });

    if (dropzone) {
      const setDrag = (active: boolean): void => {
        dropzone.classList.toggle('is-dragover', active);
      };
      ['dragenter', 'dragover'].forEach((ev) => {
        dropzone.addEventListener(ev, (e) => {
          e.preventDefault();
          setDrag(true);
        });
      });
      ['dragleave', 'dragend'].forEach((ev) => {
        dropzone.addEventListener(ev, () => setDrag(false));
      });
      dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        setDrag(false);
        const dropped = (e as DragEvent).dataTransfer?.files?.[0] ?? null;
        if (dropped) this.setSelectedFile(dropped);
      });
    }

    this.quoteDialog?.addEventListener('paste', (e) => {
      const pastedFile = (e as ClipboardEvent).clipboardData?.files?.[0] ?? null;
      if (pastedFile) this.setSelectedFile(pastedFile);
    });

    const submitBtn = document.getElementById('lead-submit-btn') as HTMLButtonElement | null;
    const submitText = document.getElementById('lead-submit-text');
    const errorBanner = document.getElementById('form-error-banner');
    const successPanel = document.getElementById('form-success-panel');
    const successDesc = document.getElementById('form-success-desc');
    const refCode = document.getElementById('form-ref-code');
    const resetBtn = document.getElementById('reset-form-btn');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.querySelector<HTMLInputElement>(':invalid')?.focus();
        return;
      }

      const t = TRANSLATIONS[this.locale];
      if (errorBanner) errorBanner.hidden = true;
      if (submitBtn) submitBtn.disabled = true;
      if (submitText) submitText.textContent = t.form.submittingBtn;

      const fd = new FormData(form);
      const cleanPhone = normalizePhone(String(fd.get('tel') ?? '')) ?? '';
      const commentVal = String(fd.get('comment') ?? '').trim();
      const payload: EmbroideryLeadPayload = {
        submittedAt: new Date().toISOString(),
        locale: this.locale,
        phone: cleanPhone,
        ...(commentVal ? { comment: commentVal } : {}),
        service: this.selectedServiceId,
        ...(this.selectedFile
          ? {
              fileName: this.selectedFile.name,
              fileSize: this.selectedFile.size,
              fileType: this.selectedFile.type,
            }
          : {}),
        sourceUrl: window.location.href,
      };

      try {
        const res = await submitEmbroideryLead(payload, this.selectedFile);
        const gtagFn = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag;
        if (typeof gtagFn === 'function') {
          gtagFn('event', 'generate_lead', {
            currency: 'UAH',
            service: this.selectedServiceId ?? 'general',
          });
        }
        form.hidden = true;
        if (successPanel) {
          successPanel.hidden = false;
          if (successDesc) successDesc.textContent = t.form.successText;
          if (refCode) refCode.textContent = res.referenceId;
          successPanel.focus();
        }
      } catch {
        if (errorBanner) {
          errorBanner.textContent = t.form.errorBanner;
          errorBanner.hidden = false;
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitText) submitText.textContent = TRANSLATIONS[this.locale].form.submitBtn;
      }
    });

    resetBtn?.addEventListener('click', () => {
      form.reset();
      this.clearSelectedFile();
      if (successPanel) successPanel.hidden = true;
      form.hidden = false;
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new EmbroideryEmpireApp().init();
});
