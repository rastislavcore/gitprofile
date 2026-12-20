import React from 'react';
import { LOCAL_STORAGE_KEY_NAME } from '../constants/index.tsx';
import { DEFAULT_THEMES } from '../constants/default-themes.tsx';
import colors from '../data/colors.json' with { type: 'json' };
import type {
  SanitizedConfig,
  SanitizedThemeConfig,
  Config,
} from '../interfaces/sanitized-config.ts';

type EventParams = {
  [key: string]: string;
};

type Colors = {
  [key: string]: { color: string | null; url: string };
};

export const isDarkishTheme = (appliedTheme: string): boolean => {
  return ['dark', 'halloween', 'forest', 'black', 'luxury', 'dracula'].includes(
    appliedTheme,
  );
};

/** Parses `@user@host` (ActivityPub handle). Returns undefined if invalid. */
const parseFediverseHandle = (
  handle: string | undefined,
): { username: string; server: string } | undefined => {
  if (!handle?.trim()) return undefined;
  const value = handle.trim();
  const indexOfAt = value.lastIndexOf('@');
  if (indexOfAt <= 0) return undefined;
  const username = value.substring(1, indexOfAt);
  const server = value.substring(indexOfAt + 1);
  if (!username || !server) return undefined;
  return { username, server };
};

/** HTTPS profile URL for rel="me" / Mastodon verification (same as Fediverse link in UI). */
export const getFediverseProfileUrl = (
  handle: string | undefined,
): string | undefined => {
  const parsed = parseFediverseHandle(handle);
  if (!parsed) return undefined;
  return `https://${parsed.server}/@${parsed.username}`;
};

/** Display form `@user@host` for the details card. */
export const getFediverseDisplayHandle = (handle: string): string => {
  const parsed = parseFediverseHandle(handle);
  if (!parsed) return handle;
  return `@${parsed.username}@${parsed.server}`;
};

/** Fediverse server hostname from `@user@host` (e.g. for Misskey embed host). */
export const getFediverseServer = (
  handle: string | undefined,
): string | undefined => parseFediverseHandle(handle)?.server;

export const getSanitizedConfig = (
  config: Config,
): SanitizedConfig | Record<string, never> => {
  try {
    return {
      github: {
        username: config.github?.username || '',
        sponsorship: config.github?.sponsorship ?? false,
      },
      projects: {
        github: {
          display: config?.projects?.github?.display ?? true,
          header: config?.projects?.github?.header || (config?.projects?.github?.automatic?.type === 'commits' ? 'GitHub Commits' : 'GitHub Projects'),
          mode: config?.projects?.github?.mode || 'automatic',
          automatic: {
            type: config?.projects?.github?.automatic?.type || 'projects',
            sortBy: config?.projects?.github?.automatic?.sortBy || 'stars',
            limit: config?.projects?.github?.automatic?.limit || 8,
            exclude: {
              forks:
                config?.projects?.github?.automatic?.exclude?.forks || false,
              projects:
                config?.projects?.github?.automatic?.exclude?.projects || [],
            },
          },
          manual: {
            projects: config?.projects?.github?.manual?.projects || [],
          },
        },
        external: {
          header: config?.projects?.external?.header || 'My Projects',
          projects: config?.projects?.external?.projects || [],
        },
      },
      seo: {
        title: config?.seo?.title,
        rssURL: config?.seo?.rssURL,
        description: config?.seo?.description,
        imageURL: config?.seo?.imageURL,
      },
      social: {
				chatgpt: config?.social?.chatgpt,
				gitlab: config?.social?.gitlab,
				huggingface: config?.social?.huggingface,
        linkedin: config?.social?.linkedin,
        twitter: config?.social?.twitter,
        fediverse: config?.social?.fediverse,
        facebook: config?.social?.facebook,
        tiktok: config?.social?.tiktok,
        instagram: config?.social?.instagram,
        reddit: config?.social?.reddit,
        threads: config?.social?.threads,
        youtube: config?.social?.youtube,
        udemy: config?.social?.udemy,
        dribbble: config?.social?.dribbble,
        behance: config?.social?.behance,
        medium: config?.social?.medium,
        dev: config?.social?.dev,
        stackoverflow: config?.social?.stackoverflow,
        wiki: config?.social?.wiki,
        website: config?.social?.website,
        phone: config?.social?.phone,
        email: config?.social?.email,
        telegram: config?.social?.telegram,
				tone: config?.social?.tone,
				whatsapp: config?.social?.whatsapp,
        researchGate: config?.social?.researchGate,
        coreid: config?.social?.coreid,
        payto: config?.social?.payto,
      },
      resume: {
        fileUrl: config?.resume?.fileUrl || '',
      },
      publicKey: {
        fileUrl: config?.publicKey?.fileUrl || '',
      },
      skills: config?.skills || [],
      experiences:
        config?.experiences
          ?.filter(
            (experience) =>
              experience.company ||
              experience.position ||
              experience.from ||
              experience.to ||
              experience.link ||
              experience.companyLink,
          )
          .map((experience) => {
            const companyLink =
              experience.companyLink?.trim() ||
              experience.link?.trim() ||
              undefined;
            return {
              company: experience.company,
              position: experience.position,
              from: experience.from,
              to: experience.to,
              ...(companyLink ? { companyLink } : {}),
            };
          }) || [],
      certifications:
        config?.certifications?.filter(
          (certification) =>
            certification.year || certification.name || certification.body,
        ) || [],
      educations:
        config?.educations?.filter(
          (item) => item.institution || item.degree || item.from || item.to,
        ) || [],
      publications: config?.publications?.filter((item) => item.title) || [],
      googleAnalytics: {
        id: config?.googleAnalytics?.id,
      },
      blog: {
        username: config?.blog?.username || '',
        source: config?.blog?.source || 'dev',
        limit: config?.blog?.limit || 5,
        display: !!config?.blog?.username && !!config?.blog?.source,
      },
      themeConfig: {
				themeColor: {
					light: config?.themeConfig?.themeColor?.light || '#FFFFFF',
					dark: config?.themeConfig?.themeColor?.dark || '#121212',
				},
        defaultTheme: config?.themeConfig?.defaultTheme || DEFAULT_THEMES[0],
        disableSwitch: config?.themeConfig?.disableSwitch || false,
        respectPrefersColorScheme:
          config?.themeConfig?.respectPrefersColorScheme || false,
        displayAvatarRing: config?.themeConfig?.displayAvatarRing ?? true,
        themes: config?.themeConfig?.themes || DEFAULT_THEMES,
      },
      footer: config?.footer,
      enablePWA: config?.enablePWA ?? true,
      githubGraph: config?.githubGraph ?? false,
      donation: {
        booster: (() => {
          const booster = config.donation?.booster;
          const coreid = booster?.coreid?.trim().toUpperCase();
          if (!booster || !coreid || !/^CB[0-9]{2}[A-F0-9]{40}$/.test(coreid)) return undefined;
          const currencies = (Array.isArray(booster.currencies)
            ? booster.currencies
            : booster.currencies?.split(',') ?? ['usd'])
            .map((currency) => currency.trim().toLowerCase())
            .filter((currency) => /^[a-z0-9]{3,8}$/.test(currency));
          return {
            coreid,
            currencies: currencies.length ? currencies.join(',') : 'usd',
            name: booster.name?.trim() || undefined,
            description: booster.description?.trim() || undefined,
          };
        })(),
        embed: (() => {
          const explicit = config.donation?.embed;
          if (
            explicit === 'github' ||
            explicit === 'fediverse' ||
            explicit === 'none'
          ) {
            return explicit;
          }
          return config.github?.sponsorship ? 'github' : 'none';
        })(),
        misskeyUserId: config.donation?.misskeyUserId?.trim() ?? '',
        embedColorScheme: (() => {
          const v = config.donation?.embedColorScheme;
          if (v === 'light' || v === 'dark' || v === 'auto') return v;
          return 'auto';
        })(),
      },
    };
  } catch (error) {
    return {};
  }
};

export const getInitialTheme = (themeConfig: SanitizedThemeConfig): string => {
  if (themeConfig.disableSwitch) {
    return themeConfig.defaultTheme;
  }

  if (
    typeof window !== 'undefined' &&
    !(localStorage.getItem(LOCAL_STORAGE_KEY_NAME) === null)
  ) {
    const savedTheme = localStorage.getItem(LOCAL_STORAGE_KEY_NAME);

    if (savedTheme && themeConfig.themes.includes(savedTheme)) {
      return savedTheme;
    }
  }

  if (themeConfig.respectPrefersColorScheme && !themeConfig.disableSwitch) {
    return typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : themeConfig.defaultTheme;
  }

  return themeConfig.defaultTheme;
};

export const skeleton = ({
  widthCls = null,
  heightCls = null,
  style = {} as React.CSSProperties,
  shape = 'rounded-full',
  className = null,
}: {
  widthCls?: string | null;
  heightCls?: string | null;
  style?: React.CSSProperties;
  shape?: string;
  className?: string | null;
}): React.ReactElement => {
  const classNames = ['bg-base-300', 'animate-pulse', shape];
  if (className) classNames.push(className);
  if (widthCls) classNames.push(widthCls);
  if (heightCls) classNames.push(heightCls);

  return React.createElement('div', {
    className: classNames.join(' '),
    style
  });
};

export const ga = {
  event(action: string, params: EventParams): void {
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any)?.gtag('event', action, params);
    } catch (error) {
      console.error(error);
    }
  },
};

export const getLanguageColor = (language: string): string => {
  const languageColors: Colors = colors;
  if (typeof languageColors[language] !== 'undefined') {
    return languageColors[language].color || 'gray';
  } else {
    return 'gray';
  }
};
