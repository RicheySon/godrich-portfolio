import published from "@/content/published.json";
import type {
  EventItem,
  Project,
  SocialLink,
  TimelineItem,
} from "@/lib/types";

export const site = published.site;
export const projects = published.projects as unknown as Project[];
export const results = published.results as unknown as TimelineItem[];
export const events = published.events as unknown as EventItem[];
export const socials = published.socials as unknown as SocialLink[];
export const headerSocials = published.headerSocials as unknown as SocialLink[];
