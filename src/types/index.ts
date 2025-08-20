export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
  isActive: boolean;
}

export interface Opportunity {
  id: string;
  company: string;
  position: string;
  experience: string;
  package: string;
  deadline: string;
  description?: string;
  isActive: boolean;
  createdAt: string;
}

export interface AdminConfig {
  password: string;
  profileName: string;
  profileBio: string;
  profileImage?: string;
}