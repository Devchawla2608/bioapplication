import {
  Instagram,
  Youtube,
  Twitter,
  Facebook,
  MessageCircle,
  Twitch,
  Github,
  Linkedin,
  Globe,
  Link,
  Video,
  MessageSquare
} from 'lucide-react';

const iconMap = {
  Instagram: Instagram,
  Youtube: Youtube,
  Twitter: Twitter,
  Facebook: Facebook,
  TikTok: Video,
  Twitch: Twitch,
  Discord: MessageSquare,
  GitHub: Github,
  LinkedIn: Linkedin,
  Website: Globe,
  Link: Link,
  Video: Video,
  MessageCircle: MessageCircle
};

export const getIconComponent = (iconName: string) => {
  return iconMap[iconName as keyof typeof iconMap] || Link;
};