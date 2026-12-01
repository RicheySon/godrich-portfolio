export type ProjectLink = {
  label: string;
  href: string;
};

export type ProjectResult = {
  kind: "win" | "built";
  title: string;
  proofLabel?: string;
  proofHref?: string;
  extra?: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  date: string;
  network?: string;
  networkKind?: "test" | "neutral";
  oneLiner?: string;
  role?: string;
  stack: string[];
  thumb?: string;
  thumbAlt?: string;
  results: ProjectResult[];
  links: ProjectLink[];
  featured: boolean;
};

export type TimelineItem = {
  date: string;
  kind: "win" | "built";
  title: string;
  result: string;
  summary?: string;
  proofLabel?: string;
  proofHref?: string;
};

export type EventPhoto = {
  src: string;
  alt: string;
};

export type EventLink = {
  label: string;
  href: string;
};

export type EventItem = {
  org: string;
  role: string;
  title: string;
  when: string;
  day: string;
  monthYear: string;
  where: string;
  summary: string;
  href?: string;
  linkLabel?: string;
  links?: EventLink[];
  upcoming?: boolean;
  photos?: EventPhoto[];
};

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
};
