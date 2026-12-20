export interface SanitizedGithub {
  username: string;
  sponsorship: boolean;
}

export interface SanitizedGitHubProjects {
  display: boolean;
  header: string;
  mode: string;
  automatic: {
    type: string;
    sortBy: string;
    limit: number;
    exclude: {
      forks: boolean;
      projects: Array<string>;
    };
  };
  manual: {
    projects: Array<string>;
  };
}

export interface SanitizedExternalProject {
  title: string;
  description?: string;
  imageUrl?: string;
  link: string;
}

export interface SanitizedExternalProjects {
  header: string;
  projects: SanitizedExternalProject[];
}

export interface SanitizedProjects {
  github: SanitizedGitHubProjects;
  external: SanitizedExternalProjects;
}

export interface SanitizedSEO {
  title?: string;
  rssURL?: string;
  description?: string;
  imageURL?: string;
  githubId?: string;
  payto?: {
    property: string;
    content: string;
  };
}

export interface SanitizedSocial {
	chatgpt?: string;
	gitlab?: string;
	huggingface?: string;
  linkedin?: string;
  twitter?: string;
  fediverse?: string;
  researchGate?: string;
  facebook?: string;
  tiktok?: string;
  instagram?: string;
  reddit?: string;
  threads?: string;
  youtube?: string;
  udemy?: string;
  dribbble?: string;
  behance?: string;
  medium?: string;
  dev?: string;
  stackoverflow?: string;
  wiki?: string;
  website?: string;
  telegram?: string;
	tone?: string;
	whatsapp?: string;
  phone?: string;
  email?: string;
  coreid?: string;
  payto?: string;
}

export interface SanitizedResume {
  fileUrl?: string;
}

export interface SanitizedPublicKey {
  fileUrl?: string;
}

export interface SanitizedExperience {
  company?: string;
  position?: string;
  from?: string;
  to?: string;
  companyLink?: string;
}

export interface SanitizedCertification {
  body?: string;
  name?: string;
  year?: string;
  link?: string;
}

export interface SanitizedEducation {
  institution?: string;
  degree?: string;
  from?: string;
  to?: string;
}

export interface SanitizedPublication {
  title?: string;
  conferenceName?: string;
  journalName?: string;
  authors?: string;
  link?: string;
  description?: string;
}

export interface SanitizedGoogleAnalytics {
  id?: string;
}

export interface SanitizedDonation {
  embed: 'none' | 'github' | 'fediverse';
  misskeyUserId: string;
  /** Misskey iframe: force light/dark or follow browser (`auto`). */
  embedColorScheme: 'auto' | 'light' | 'dark';
  booster?: {
    coreid: string;
    currencies: string;
    name?: string;
    description?: string;
  };
}

export interface SanitizedBlog {
  display: boolean;
  source: string;
  username: string;
  limit: number;
}

export interface SanitizedThemeConfig {
	themeColor?: {
		light?: string;
		dark?: string;
	};
  defaultTheme: string;
  disableSwitch: boolean;
  respectPrefersColorScheme: boolean;
  displayAvatarRing: boolean;
  themes: Array<string>;
}

export interface SanitizedConfig {
  github: SanitizedGithub;
  projects: SanitizedProjects;
  seo: SanitizedSEO;
  social: SanitizedSocial;
  resume: SanitizedResume;
  publicKey: SanitizedPublicKey;
  skills: Array<string>;
  experiences: Array<SanitizedExperience>;
  educations: Array<SanitizedEducation>;
  certifications: Array<SanitizedCertification>;
  publications: Array<SanitizedPublication>;
  googleAnalytics: SanitizedGoogleAnalytics;
  blog: SanitizedBlog;
  themeConfig: SanitizedThemeConfig;
  footer?: string;
  enablePWA: boolean;
  githubGraph: boolean;
  donation: SanitizedDonation;
}

export interface Config {
  github?: Partial<SanitizedGithub>;
  projects?: Partial<SanitizedProjects>;
  seo?: Partial<SanitizedSEO>;
  social?: Partial<SanitizedSocial>;
  resume?: Partial<SanitizedResume>;
  publicKey?: Partial<SanitizedPublicKey>;
  skills?: Array<string>;
  experiences?: Array<Partial<SanitizedExperience> & { link?: string }>;
  educations?: Array<Partial<SanitizedEducation>>;
  certifications?: Array<Partial<SanitizedCertification>>;
  publications?: Array<Partial<SanitizedPublication>>;
  googleAnalytics?: Partial<SanitizedGoogleAnalytics>;
  blog?: Partial<SanitizedBlog>;
  themeConfig?: Partial<SanitizedThemeConfig>;
  footer?: string;
  enablePWA?: boolean;
  githubGraph?: boolean;
  donation?: Partial<Omit<SanitizedDonation, 'booster'>> & {
    booster?: {
      coreid: string;
      currencies?: string | string[];
      name?: string;
      description?: string;
    };
  };
}
