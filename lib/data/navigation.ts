/**
 * Sprint 10.1 — Navigation map.
 *
 * Single source of truth for the top-level menu structure (5 categories) and
 * the mega-menu dropdowns. Follows the hybrid model agreed in Sprint 10 planning:
 * category-first menu (services / measures / tools / knowledge / cabinets),
 * lifecycle-second main page.
 *
 * Key architectural decision recorded here:
 *   Geoanalytics has ONE home (Tools → Геоаналитика) but appears via DEEP-LINKS
 *   in Services/Start and Services/Current operations. Those deep-links don't
 *   duplicate the module — they're navigation entries that route to `/modules/geo`
 *   with a URL hint for a startup-friendly UI mode.
 */

import type { NavCategory, Role } from '@/lib/types';

/**
 * A link inside a mega-menu group. Either a module ref (by slug) or a direct
 * href. The slug form lets the menu pull title/description/phase from module
 * metadata without hard-coding copy in two places.
 */
export interface NavLink {
  /** Reference to an existing ModuleMeta. If present, title/desc come from module data. */
  moduleSlug?: string;
  /** Override href — used for deep-links (e.g. /modules/geo?mode=start). */
  href?: string;
  /** Override title when the link is NOT a direct module entry (deep-links, roles). */
  titleKey?: string;
  /** Optional short helper copy. */
  descKey?: string;
  /** Marks this entry as a deep-link into a module with a different framing. */
  isDeepLink?: boolean;
  /** Tag: "Главный вход в модуль" — set on the canonical entry of a multi-entry module. */
  isPrimaryHome?: boolean;
}

export interface NavGroup {
  /** Group header inside the mega-menu (e.g. "Старт бизнеса"). */
  titleKey: string;
  /** Optional one-line descriptor for the group. */
  descKey?: string;
  links: NavLink[];
}

export interface NavCategoryDef {
  id: NavCategory;
  /** i18n key for the top-level label visible in the header. */
  labelKey: string;
  /** i18n key for the short description shown at the top of the mega-menu. */
  descKey: string;
  /** Column-laid groups inside the mega-menu dropdown. */
  groups: NavGroup[];
  /** If present, the category expands to a full mega-menu; otherwise it's a simple link. */
  href?: string;
}

/**
 * The five top-level menu entries.
 * Order matters: this is the visual left-to-right sequence in the header.
 */
export const NAV_CATEGORIES: NavCategoryDef[] = [
  // ─── 1. СЕРВИСЫ ────────────────────────────────────────────────────
  // Transactional modules organized by lifecycle stage.
  // Geoanalytics enters here as a deep-link ("Выбрать место для бизнеса").
  {
    id: 'services',
    labelKey: 'nav.services',
    descKey: 'nav.services.desc',
    groups: [
      {
        titleKey: 'nav.services.start',
        descKey: 'nav.services.start.desc',
        links: [
          { moduleSlug: 'qBiz' },
          { moduleSlug: 'qReg' },
          {
            // Deep-link into Geoanalytics in "startup" mode.
            href: '/modules/geo?mode=start',
            titleKey: 'nav.services.start.geo',
            descKey: 'nav.services.start.geo.desc',
            isDeepLink: true,
          },
        ],
      },
      {
        titleKey: 'nav.services.run',
        descKey: 'nav.services.run.desc',
        links: [
          { moduleSlug: 'qRep' },
          {
            // Deep-link into the B2G tab of the comms module.
            href: '/modules/comms?tab=b2g',
            titleKey: 'nav.services.run.b2g',
            descKey: 'nav.services.run.b2g.desc',
            isDeepLink: true,
          },
          { moduleSlug: 'qInf' },
        ],
      },
      {
        titleKey: 'nav.services.close',
        descKey: 'nav.services.close.desc',
        links: [{ moduleSlug: 'qClose' }],
      },
    ],
  },

  // ─── 2. МЕРЫ ПОДДЕРЖКИ ─────────────────────────────────────────────
  {
    id: 'measures',
    labelKey: 'nav.measures',
    descKey: 'nav.measures.desc',
    groups: [
      {
        titleKey: 'nav.measures.registry',
        links: [{ moduleSlug: 'registry', isPrimaryHome: true }],
      },
      {
        titleKey: 'nav.measures.workflow',
        links: [{ moduleSlug: 'qWF' }],
      },
      {
        titleKey: 'nav.measures.champions',
        links: [{ moduleSlug: 'qChamp' }],
      },
      {
        titleKey: 'nav.measures.ai',
        links: [
          {
            href: '/modules/registry?ai=1',
            titleKey: 'nav.measures.ai.title',
            descKey: 'nav.measures.ai.desc',
            isDeepLink: true,
          },
        ],
      },
    ],
  },

  // ─── 3. ИНСТРУМЕНТЫ РОСТА ──────────────────────────────────────────
  // Geoanalytics primary home lives here.
  {
    id: 'tools',
    labelKey: 'nav.tools',
    descKey: 'nav.tools.desc',
    groups: [
      {
        titleKey: 'nav.tools.partnerships',
        descKey: 'nav.tools.partnerships.desc',
        links: [
          {
            // Deep-link into the B2B tab of the comms module.
            href: '/modules/comms?tab=b2b',
            titleKey: 'nav.tools.b2b',
            descKey: 'nav.tools.b2b.desc',
            isDeepLink: true,
          },
          { moduleSlug: 'nProcure' },
        ],
      },
      {
        titleKey: 'nav.tools.sales',
        descKey: 'nav.tools.sales.desc',
        links: [{ moduleSlug: 'ecommerce' }],
      },
      {
        titleKey: 'nav.tools.analytics',
        descKey: 'nav.tools.analytics.desc',
        links: [
          // Canonical home of Geoanalytics.
          { moduleSlug: 'geo', isPrimaryHome: true },
          { moduleSlug: 'maturity' },
        ],
      },
    ],
  },

  // ─── 4. БАЗА ЗНАНИЙ ────────────────────────────────────────────────
  {
    id: 'knowledge',
    labelKey: 'nav.knowledge',
    descKey: 'nav.knowledge.desc',
    groups: [
      {
        titleKey: 'nav.knowledge.info',
        links: [{ moduleSlug: 'info', isPrimaryHome: true }],
      },
      {
        titleKey: 'nav.knowledge.guides',
        links: [{ moduleSlug: 'nPath' }, { moduleSlug: 'nStartup' }],
      },
      {
        titleKey: 'nav.knowledge.regulations',
        links: [{ moduleSlug: 'qNews' }],
      },
      {
        titleKey: 'nav.knowledge.learning',
        links: [{ moduleSlug: 'nLearn' }, { moduleSlug: 'nCheck' }],
      },
    ],
  },

  // ─── 5. КАБИНЕТЫ ───────────────────────────────────────────────────
  // Every cabinet is role-scoped. MEF cabinet is where BI / Policy Dashboard lives.
  {
    id: 'cabinets',
    labelKey: 'nav.cabinets',
    descKey: 'nav.cabinets.desc',
    groups: [
      {
        titleKey: 'nav.cabinets.business',
        descKey: 'nav.cabinets.business.desc',
        links: [
          {
            href: '/cabinet?role=entrepreneur',
            titleKey: 'nav.cabinets.entrepreneur',
            descKey: 'nav.cabinets.entrepreneur.desc',
          },
        ],
      },
      {
        titleKey: 'nav.cabinets.government',
        descKey: 'nav.cabinets.government.desc',
        links: [
          {
            href: '/cabinet?role=regionalMef',
            titleKey: 'nav.cabinets.regionalMef',
            descKey: 'nav.cabinets.regionalMef.desc',
          },
          {
            href: '/cabinet?role=mef',
            titleKey: 'nav.cabinets.mef',
            descKey: 'nav.cabinets.mef.desc',
          },
          {
            href: '/cabinet?role=agency',
            titleKey: 'nav.cabinets.agency',
            descKey: 'nav.cabinets.agency.desc',
          },
        ],
      },
    ],
  },
];

/**
 * The 4 lifecycle doors shown right under the hero.
 * Each door opens a curated selection of modules relevant to that stage.
 */
export interface LifecycleDoor {
  stage: 'start' | 'run' | 'grow' | 'close';
  titleKey: string;
  subtitleKey: string;
  iconName: string;
  /** Slugs of modules featured inside this door's preview. */
  featuredModules: string[];
  /** Accent tone — controls the door's colour treatment. */
  accent: 'navy' | 'gold' | 'success' | 'muted';
}

export const LIFECYCLE_DOORS: LifecycleDoor[] = [
  {
    stage: 'start',
    titleKey: 'lifecycle.start.title',
    subtitleKey: 'lifecycle.start.subtitle',
    iconName: 'Rocket',
    featuredModules: ['qBiz', 'geo', 'nPath', 'maturity'],
    accent: 'gold',
  },
  {
    stage: 'run',
    titleKey: 'lifecycle.run.title',
    subtitleKey: 'lifecycle.run.subtitle',
    iconName: 'CheckCircle2',
    featuredModules: ['qRep', 'comms', 'info', 'qNews'],
    accent: 'navy',
  },
  {
    stage: 'grow',
    titleKey: 'lifecycle.grow.title',
    subtitleKey: 'lifecycle.grow.subtitle',
    iconName: 'TrendingUp',
    featuredModules: ['registry', 'ecommerce', 'nProcure', 'geo'],
    accent: 'success',
  },
  {
    stage: 'close',
    titleKey: 'lifecycle.close.title',
    subtitleKey: 'lifecycle.close.subtitle',
    iconName: 'LogOut',
    featuredModules: ['qClose'],
    accent: 'muted',
  },
];

/**
 * The 6 "quick task" chips inside the hero search area.
 * Each chip is a common intent expressed in first-person language,
 * inspired by business.gov.au / gobusiness.gov.sg task-oriented entry points.
 */
export interface HeroChip {
  id: string;
  labelKey: string;
  href: string;
  iconName: string;
}

export const HERO_CHIPS: HeroChip[] = [
  { id: 'register', labelKey: 'hero.chip.register', href: '/modules/qBiz', iconName: 'FilePlus2' },
  { id: 'find-measure', labelKey: 'hero.chip.findMeasure', href: '/modules/registry', iconName: 'BookMarked' },
  { id: 'place', labelKey: 'hero.chip.place', href: '/modules/geo?mode=start', iconName: 'MapPin' },
  { id: 'b2g', labelKey: 'hero.chip.b2g', href: '/modules/comms?tab=b2g', iconName: 'MessagesSquare' },
  { id: 'ecommerce', labelKey: 'hero.chip.ecommerce', href: '/modules/ecommerce', iconName: 'ShoppingBag' },
  { id: 'maturity', labelKey: 'hero.chip.maturity', href: '/modules/maturity', iconName: 'Gauge' },
];

/**
 * Helper — list cabinet roles in a fixed order for the UI.
 */
export const CABINET_ROLES: { role: Role; labelKey: string; descKey: string; iconName: string }[] = [
  { role: 'entrepreneur', labelKey: 'cabinet.role.entrepreneur', descKey: 'cabinet.role.entrepreneur.desc', iconName: 'UserCheck' },
  { role: 'regionalMef', labelKey: 'cabinet.role.regionalMef', descKey: 'cabinet.role.regionalMef.desc', iconName: 'ShieldCheck' },
  { role: 'mef', labelKey: 'cabinet.role.mef', descKey: 'cabinet.role.mef.desc', iconName: 'Crown' },
  { role: 'agency', labelKey: 'cabinet.role.agency', descKey: 'cabinet.role.agency.desc', iconName: 'Building2' },
];
