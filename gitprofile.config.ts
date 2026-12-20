// gitprofile.config.ts

const CONFIG = {
  github: {
    username: 'rastislavcore', // Your GitHub org/user name. (This is the only required config)
    sponsorship: true, // Legacy: if `donation.embed` is omitted, true maps to GitHub embed
  },
  donation: {
    /** `github` | `fediverse` (Misskey) | `none` — hide the donation card */
    embed: 'fediverse' as const,
    /** Misskey user id (from your instance settings/API), not @handle. Host from `social.fediverse`. */
    misskeyUserId: '9ram8rq2axwj0001',
    /** Misskey iframe only: `light`, `dark`, or `auto` (browser may pick). */
    embedColorScheme: 'light' as const,
    booster: {
      coreid: 'CB69082B2C09F1835583DE35AADEEF70C4E1350AB04B',
      currencies: 'usd,eur,jpy,xcb,ctn,csk',
      name: 'Rastislav ₡ore',
      description: 'Donation',
    },
  },
  /**
   * If you are deploying to https://<USERNAME>.github.io/, for example your repository is at https://github.com/arifszn/arifszn.github.io, set base to '/'.
   * If you are deploying to https://<USERNAME>.github.io/<REPO_NAME>/,
   * for example your repository is at https://github.com/arifszn/portfolio, then set base to '/portfolio/'.
   */
  base: '/',
  projects: {
    github: {
      display: true, // Display GitHub projects?
      header: 'Public GitHub commits',
      mode: 'automatic', // Mode can be: 'automatic' or 'manual'
      automatic: {
        type: 'commits', // 'commits' will display user's commit, 'projects' will display projects by user.
        sortBy: 'committer-date', // Sort projects by 'stars', 'updated' or 'committer-date'.
        limit: 8, // How many projects to display.
        exclude: {
          forks: false, // Forked projects will not be displayed if set to true.
          projects: [], // These projects will not be displayed. example: ['arifszn/my-project1', 'arifszn/my-project2']
        },
      },
      manual: {
        // Properties for manually specifying projects
        projects: [], // List of repository names to display. example: ['arifszn/my-project1', 'arifszn/my-project2']
      },
    },
    external: {
      header: 'My Projects',
      // To hide the `External Projects` section, keep it empty.
      projects: [],
    },
  },
  seo: {
    title: 'Rastislav ₡ore — Contacts, Portfolio & Blog',
    rssURL: '',
    description: 'Rastislav ₡ore is a blockchain engineer, software developer, and open-source contributor.',
    imageURL: '',
    githubId: '537310', // GitHub user id. To get your id, visit https://api.github.com/users/<username>
    payto: {
      property: 'ican/xcb',
      content: 'CB69082B2C09F1835583DE35AADEEF70C4E1350AB04B',
    },
  },
	social: {
		// Profile details
		coreid: '', // visit https://corepass.net/ to create your Core ID
		payto: 'payto://xcb/CB69082B2C09F1835583DE35AADEEF70C4E1350AB04B?org=vasicka.eu&color-b=37c848', // visit https://payto.money/ to generate your payto link
		website: 'https://nest.owasp.org/members/rastislavcore',

		// Contacts
		email: 'rastislav@onion.email?subject=Contact%20from%20portfolio&key=https%3A%2F%2Fkeys.openpgp.org%2Fvks%2Fv1%2Fby-fingerprint%2FF670A2D3626AB878A46D7AA8879FF4E05B438A11',
		phone: '',
		telegram: '',
		tone: '', // https://tone.onl/user#@username or tone://group/@weekend
		whatsapp: '', // International phone number or WhatsApp deep link

		// Publishing
		dev: 'rastislavcore',
		medium: '',
		researchGate: '',
		udemy: '',

		// Socials
		behance: '',
		chatgpt: '',
		dribbble: '',
		facebook: '',
		fediverse: '@rastislav@coretalk.space',
		gitlab: '', // GitLab username
		huggingface: '',
		instagram: '',
		linkedin: 'rastislavcore',
		reddit: '',
		stackoverflow: '',
		threads: '',
		tiktok: '',
		wiki: 'https://en.everybodywiki.com/Rastislav_Va%C5%A1i%C4%8Dka',
		twitter: 'rastislavcore',
		youtube: '',
	},
  resume: {
    fileUrl:
      '', // Empty fileUrl will hide the `Download Resume` button.
  },
  publicKey: {
    fileUrl:
      'https://keys.openpgp.org/vks/v1/by-fingerprint/F670A2D3626AB878A46D7AA8879FF4E05B438A11', // Empty publickey will hide the `Download Public key` button.
  },
  skills: [
    'Blockchain',
    'OWASP',
    'DeFi',
    'DePIN',
    'Smart Contracts',
    'RWA',
    'Rust',
    'Golang',
    'TypeScript',
    'Web4',
    'CyberSec',
    'ZTA'
  ],
  experiences: [
    {
      company: 'ARAX',
      position: 'CTO',
      link: 'https://arax.cc',
    },
    {
      company: 'CoDeTech',
      position: 'CIO',
      link: 'https://codetech.cc',
    },
    {
      company: 'CORE FOUNDATION',
      position: 'Co-Founder',
    },
    {
      company: 'Blockchain Hub CA',
      position: 'Co-Founder & Dev maintainer',
      link: 'https://github.com/bchainhub',
    },
    {
      company: 'PayTo Alliance',
      position: 'Co-Founder',
      link: 'https://payto.onl',
    },
    {
      company: 'Core Labs',
      position: 'Co-Founder',
      link: 'https://github.com/core-laboratories',
    },
    {
      company: 'Core ◆ Talk',
      position: 'Co-Founder & Admin',
      link: 'https://coretalk.space',
    },
  ],
  certifications: [],
  educations: [],
  publications: [],
  // Display articles from your medium or dev account. (Optional)
  blog: {
    source: 'dev', // medium | dev
    username: 'rastislavcore', // to hide blog section, keep it empty
    limit: 4, // How many articles to display. Max is 10.
  },
  googleAnalytics: {
    id: '', // GA3 tracking id/GA4 tag id UA-XXXXXXXXX-X | G-XXXXXXXXXX
  },
  themeConfig: {
		// Browser theme colors for the user's preferred color scheme.
		themeColor: {
			light: '#d2e2c0',
			dark: '#11180b',
		},
    defaultTheme: 'light',

    // Hides the switch in the navbar
    // Useful if you want to support a single color mode
    disableSwitch: true,

    // Should use the prefers-color-scheme media-query,
    // using user system preferences, instead of the hardcoded defaultTheme
    respectPrefersColorScheme: true,

    // Display the ring in Profile picture
    displayAvatarRing: false,

    // Available themes. To remove any theme, exclude from here.
    themes: [
      'light',
      'dark',
    ],
  },

  // Optional Footer. Supports plain text or HTML.
  footer: `Made with <a
    class="text-primary"
    href="https://github.com/rastislavcore/gitprofile"
    target="_blank"
    rel="noreferrer"
  >Magic & Tweaks 🪄</a>`,

  enablePWA: true,

  // GitHub Graph
  githubGraph: true,
};

export default CONFIG;
