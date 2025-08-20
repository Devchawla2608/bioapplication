import { SocialLink, Opportunity, AdminConfig } from '../types';

const STORAGE_KEYS = {
  SOCIAL_LINKS: 'bioapp_social_links',
  OPPORTUNITIES: 'bioapp_opportunities',
  ADMIN_CONFIG: 'bioapp_admin_config',
  AUTH_TOKEN: 'bioapp_auth_token',
};

// Default data
const DEFAULT_ADMIN_CONFIG: AdminConfig = {
  password: 'admin123',
  profileName: 'Deepanshu Chawla',
  profileBio: 'Creating amazing content & sharing opportunities',
};

export const links: SocialLink[] = [
  {
    id: '1',
    platform: 'Instagram',
    url: 'https://instagram.com/bytethe404',
    icon: 'Instagram',
    isActive: true,
  },
  {
    id: '2',
    platform: 'YouTube',
    url: 'https://www.youtube.com/@bytethe404',
    icon: 'Youtube',
    isActive: true,
  },
  {
    id: '3',
    platform: 'Linkedin',
    url: 'https://www.linkedin.com/in/deepanshu-chawla-627760220/',
    icon: 'video',
    isActive: true,
  },
];

export const opportunities: Opportunity[] = [
{
  id: '1',
  company: 'JioStar',
  position: 'Software Development Engineer - I',
  experience: 'Fresher (2025 graduates)',
  package: 'Competitive (as per industry standards)',
  deadline: '2024-02-20',
  description: 'Candidate must have strong programming skills in Java, JavaScript, Python, or Golang, along with good knowledge of data structures, algorithms, UNIX/Linux systems, and modern frameworks/tools. Prior internship experience in the tech domain is preferred.',
  isActive: true,
  createdAt: new Date().toISOString(),
}
];



export const setOpportunities = (opportunities: Opportunity[]): void => {
  localStorage.setItem(STORAGE_KEYS.OPPORTUNITIES, JSON.stringify(opportunities));
};

export const getAdminConfig = (): AdminConfig => {
  const stored = localStorage.getItem(STORAGE_KEYS.ADMIN_CONFIG);
  if (!stored) {
    setAdminConfig(DEFAULT_ADMIN_CONFIG);
    return DEFAULT_ADMIN_CONFIG;
  }
  return JSON.parse(stored);
};

export const setAdminConfig = (config: AdminConfig): void => {
  localStorage.setItem(STORAGE_KEYS.ADMIN_CONFIG, JSON.stringify(config));
};

export const getAuthToken = (): string | null => {
  return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
};

export const setAuthToken = (token: string): void => {
  localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
};

export const clearAuthToken = (): void => {
  localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
};