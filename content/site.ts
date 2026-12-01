import type {
  EventItem,
  Project,
  SocialLink,
  TimelineItem,
} from "@/lib/types";

export const site = {
  name: "Godrich Armah",
  givenName: "Godrich",
  familyName: "Armah",
  aka: "Royale Alaka",
  github: "RicheySon",
  location: "Accra, Ghana",
  monogram: "GM",
  role:
    "Backend, web and blockchain developer in Accra. Co-founder, OPAL. Sui DevRel and event host.",
  supporting:
    "I build consumer-focused blockchain products and help run developer and privacy education in Accra. I am a Level 400 BTech Cyber Security student at Accra Technical University.",
  url: "https://godrich-armah.vercel.app",
  title:
    "Godrich Armah (Royale Alaka) | Backend, web and blockchain developer",
  description:
    "Backend, web and blockchain developer in Accra. Co-founder, OPAL. Sui DevRel and event host. I build consumer-focused blockchain products and help run developer and privacy education in Accra.",
  nav: [
    { id: "work", label: "Selected work" },
    { id: "results", label: "Results" },
    { id: "community", label: "Community" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],
  about: [
    "I am Godrich Armah, also known as Royale Alaka (RicheySon on GitHub). I am a backend, web and blockchain developer in Accra, and Co-founder, OPAL (tryopal.asia), a risk-intelligence product for Southeast Asian SMEs, built for the Zurich Insurance x MAS Global FinTech Hackcelerator 2026.",
    "I build consumer-focused products across Bitcoin Cash, Stellar, Sui, Solana and related ecosystems. I care about API security, secure software development and practical tools for Ghanaian and African users.",
    "I work as a Sui DevRel (richeyson on Sui), including community work with Sui Network Ghana. I host and co-host events for Zcash Ghana, including Privacy Meets Payments on 1 October 2026 at Google Accra (91 registered, 48 attended) and the Accra Technical University meetup on 12 December 2026. I hosted the Binance community meetup at Accra Technical University on 31 October 2026.",
    "I am a Level 400 BTech Cyber Security student at Accra Technical University. My final-year project is the design of an AI-based detection and reporting system for online blackmail and sextortion among young adults (working title: Guardian AI), in progress. No implementation results are claimed.",
  ],
  stack: [
    "TypeScript",
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "Rust",
    "Stellar Soroban",
    "Sui Move",
    "CashScript",
    "Bitcoin Cash CashTokens",
    "Tailwind CSS",
    "Zustand",
    "IPFS",
    "Pinata",
    "Vercel",
  ],
  practices: [
    "REST API design and security",
    "Authentication",
    "Databases",
    "Testing",
    "Technical documentation",
    "Secure software development",
  ],
};

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    handle: "RicheySon",
    href: "https://github.com/RicheySon",
  },
  {
    label: "X",
    handle: "@RoyaleAlaka",
    href: "https://x.com/RoyaleAlaka",
  },
  {
    label: "LinkedIn",
    handle: "Godrich Armah",
    href: "https://www.linkedin.com/in/godrich-armah-159a192b9",
  },
  {
    label: "DoraHacks",
    handle: "alaka",
    href: "https://dorahacks.io/builder/alaka",
  },
  {
    label: "Luma",
    handle: "Events",
    href: "https://luma.com/user/usr-hiXt6PSWFBA0wn2",
  },
  {
    label: "OPAL",
    handle: "tryopal.asia",
    href: "https://tryopal.asia",
  },
];

export const headerSocials = socials.slice(0, 5);

export const projects: Project[] = [
  {
    slug: "solgo",
    title: "SOLGO",
    date: "Nov 2026",
    network: "Solana Devnet",
    networkKind: "test",
    oneLiner:
      "Pocket SOL/USD up-or-down price-call game on a retro handheld-style interface. Pyth settles the result on Solana devnet. Play money only.",
    role: "Built with dcablorh",
    stack: ["Solana", "Pyth", "Devnet"],
    thumb: "/thumbs/solgo.jpg",
    thumbAlt: "SOLGO live site home screen, Call the next tick",
    results: [
      {
        kind: "win",
        title: "2nd Ghana · Dev3pack accelerator",
        proofLabel: "Proof: @dev3pack_GH",
        proofHref:
          "https://x.com/dev3pack_GH/status/2127257515494723808",
      },
    ],
    links: [
      { label: "Live", href: "https://solgo-web.vercel.app" },
      { label: "Repo", href: "https://github.com/dcablorh/solgo" },
      {
        label: "Watch demo",
        href: "https://www.youtube.com/watch?v=e9lHZBZPu_4",
      },
    ],
    featured: true,
  },
  {
    slug: "agentos-web3",
    title: "AgentOS-Web3",
    date: "Dec 2025",
    network: "Web3",
    networkKind: "neutral",
    oneLiner:
      "Autonomous Web3 AI agent with persistent memory, contract interaction and x402 micropayments. Built at Quack AI Autumn Camp with Henry Sam Marfo.",
    role: "Built with Henry Sam Marfo",
    stack: ["AI agents", "x402", "Smart contracts"],
    thumb: "/thumbs/agentos.jpg",
    thumbAlt: "AgentOS-Web3 live site home screen",
    results: [
      {
        kind: "win",
        title: "ChainGPT 3rd · $3,000",
        proofLabel: "Proof: Quack AI",
        proofHref:
          "https://x.com/QuackAI_AI/status/2003473239708967178",
      },
      {
        kind: "win",
        title: "Unibase · 500 USDT",
        proofLabel: "Proof: Quack AI",
        proofHref:
          "https://x.com/QuackAI_AI/status/2003473242418462876",
      },
    ],
    links: [
      { label: "Live", href: "https://agent-os-web3.vercel.app" },
      {
        label: "Repo",
        href: "https://github.com/RicheySon/AgentOS-web3",
      },
    ],
    featured: true,
  },
  {
    slug: "opal",
    title: "OPAL",
    date: "2026",
    network: "Web app",
    networkKind: "neutral",
    oneLiner:
      "Risk intelligence for Southeast Asian SMEs. A short 12-question business check returns a score from 0 to 100 and coverage gaps in dollars. The product does not sell insurance or bind cover.",
    role: "Co-founder, OPAL",
    stack: ["Risk scoring", "SME coverage gaps"],
    thumb: "/thumbs/opal.jpg",
    thumbAlt: "OPAL live site home screen",
    results: [
      {
        kind: "built",
        title: "Built for Zurich x MAS GFH 2026",
      },
    ],
    links: [{ label: "Live", href: "https://tryopal.asia" }],
    featured: true,
  },
  {
    slug: "bazaar",
    title: "Bazaar",
    date: "Feb 2026",
    network: "BCH Chipnet",
    networkKind: "test",
    oneLiner:
      "Peer-to-peer, non-custodial NFT marketplace on Bitcoin Cash: minting, listings, auctions, atomic swaps, royalties and IPFS storage via Pinata. Tested on BCH Chipnet. Mainnet launch is not claimed.",
    role: "Developer",
    stack: ["CashTokens", "CashScript", "IPFS", "Pinata"],
    thumb: "/thumbs/bazaar.jpg",
    thumbAlt: "Bazaar live site home screen",
    results: [
      {
        kind: "built",
        title: "Built in the BCH-1 window",
      },
    ],
    links: [
      { label: "Live", href: "https://bazaar-three-gamma.vercel.app" },
      { label: "Repo", href: "https://github.com/RicheySon/Bazaar" },
      {
        label: "Watch demo",
        href: "https://www.youtube.com/watch?v=vMglusod5mo",
      },
    ],
    featured: true,
  },
  {
    slug: "kobopot",
    title: "KoboPot",
    date: "Oct 2026",
    network: "Stellar Testnet",
    networkKind: "test",
    oneLiner:
      "Round-up savings on Stellar testnet. Record a purchase, choose a fixed amount or a round-up, and approve DUSD from a connected wallet. Purchases are simulated and DUSD has no real value.",
    role: "Developer",
    stack: ["Stellar", "DUSD", "Wallet connect"],
    thumb: "/thumbs/kobopot.jpg",
    thumbAlt: "KoboPot live site home screen",
    results: [
      {
        kind: "built",
        title: "Stellar 14 build",
        proofLabel: "Launch post",
        proofHref:
          "https://x.com/RoyaleAlaka/status/2111426368865231167",
      },
    ],
    links: [
      { label: "Live", href: "https://kobo-pot.vercel.app" },
      { label: "Repo", href: "https://github.com/RicheySon/Kobo_Pot" },
    ],
    featured: true,
  },
  {
    slug: "latinbridge",
    title: "LatinBridge",
    date: "Oct 2025",
    network: "Polkadot Paseo Testnet",
    networkKind: "test",
    oneLiner:
      "Remittance contracts deployed to Polkadot Paseo testnet. Built for LATIN HACK 2025. Credited as blockchain lead on DoraHacks. Built with Henry Sam Marfo.",
    role: "Blockchain lead, with Henry Sam Marfo",
    stack: ["Polkadot", "Paseo", "Smart contracts"],
    thumb: "/thumbs/latinbridge.jpg",
    thumbAlt: "LatinBridge live site home screen",
    results: [
      {
        kind: "built",
        title: "LATIN HACK 2025 · submitted",
      },
    ],
    links: [
      {
        label: "Live",
        href: "https://latinbridge-remittance.vercel.app",
      },
      {
        label: "Repo",
        href: "https://github.com/henrysammarfo/latinbridge-remittance",
      },
      {
        label: "DoraHacks",
        href: "https://dorahacks.io/build/34583",
      },
    ],
    featured: true,
  },
  {
    slug: "sencheq",
    title: "Sencheq",
    date: "2026",
    network: "Stellar Testnet",
    networkKind: "test",
    oneLiner:
      "Cheques you send by link. USDC on Stellar is held in a Soroban escrow and returns to the sender if nobody claims it. Local cash-out is being connected and is not live yet.",
    role: "Smart contracts, with DC Ablorh (product) and Richmond Andoh (full-stack)",
    stack: ["Stellar", "Soroban", "USDC"],
    thumb: "/thumbs/sencheq.jpg",
    thumbAlt: "Sencheq typographic project still",
    results: [
      {
        kind: "built",
        title: "Stellar Buildathon Ghana entry",
      },
    ],
    links: [
      { label: "Live", href: "https://sencheq.vercel.app" },
      { label: "Repo", href: "https://github.com/dcablorh/cheque" },
    ],
    featured: true,
  },
  {
    slug: "proof",
    title: "PROOF",
    date: "Sep 2026",
    network: "Base Sepolia",
    networkKind: "test",
    oneLiner:
      "A fail-closed spend gate for AI agents, built with AgentKit, using Base Sepolia USDC.",
    role: "Builder",
    stack: ["AgentKit", "Base Sepolia", "USDC"],
    thumb: "/thumbs/proof.jpg",
    thumbAlt: "PROOF typographic project still",
    results: [
      {
        kind: "built",
        title: "Shipped on Base Sepolia",
        proofLabel: "Launch post",
        proofHref:
          "https://x.com/RoyaleAlaka/status/2104315081840353299",
      },
    ],
    links: [
      { label: "Live", href: "https://proof-smoky.vercel.app" },
      { label: "Repo", href: "https://github.com/RicheySon/proof" },
      {
        label: "Watch demo",
        href: "https://x.com/RoyaleAlaka/status/2104332694331314504",
      },
    ],
    featured: true,
  },
  {
    slug: "momo-history-passport",
    title: "MoMo history passport",
    date: "Aug 2026",
    network: "Team project",
    networkKind: "neutral",
    oneLiner:
      "Team project with EthAppsGuild, betechconnected and Henry Sam Marfo.",
    role: "Team member, with EthAppsGuild, betechconnected and Henry Sam Marfo",
    stack: ["Mobile money"],
    thumb: "/thumbs/momo.jpg",
    thumbAlt: "MoMo history passport typographic project still",
    results: [
      {
        kind: "built",
        title: "Team project",
        proofLabel: "Team post",
        proofHref:
          "https://x.com/RoyaleAlaka/status/2085475336578286058",
      },
    ],
    links: [
      {
        label: "Post",
        href: "https://x.com/RoyaleAlaka/status/2085475336578286058",
      },
    ],
    featured: true,
  },
];

export const results: TimelineItem[] = [
  {
    date: "Nov 2026",
    kind: "win",
    title: "SOLGO",
    result: "2nd in Ghana, Dev3pack Global Hackathon",
    summary: "Accelerator place in The Bridge. Event window 27 to 29 November 2026.",
    proofLabel: "@dev3pack_GH · 30 Nov 2026",
    proofHref: "https://x.com/dev3pack_GH/status/2127257515494723808",
  },
  {
    date: "17 Oct 2026",
    kind: "built",
    title: "KoboPot",
    result: "Built during Stellar 14",
    summary:
      "Judging window 5 to 17 October 2026. Launch post on 17 October 2026. No placement claimed.",
    proofLabel: "Launch post",
    proofHref: "https://x.com/RoyaleAlaka/status/2111426368865231167",
  },
  {
    date: "27 Sep 2026",
    kind: "built",
    title: "PROOF",
    result: "Fail-closed spend gate for AI agents",
    summary: "AgentKit, Base Sepolia USDC. Shipped, not a trophy.",
    proofLabel: "Launch post",
    proofHref: "https://x.com/RoyaleAlaka/status/2104315081840353299",
  },
  {
    date: "6 Aug 2026",
    kind: "built",
    title: "MoMo history passport",
    result: "Team project",
    summary:
      "With EthAppsGuild, betechconnected and Henry Sam Marfo. No placement claimed.",
    proofLabel: "Team post",
    proofHref: "https://x.com/RoyaleAlaka/status/2085475336578286058",
  },
  {
    date: "2026",
    kind: "built",
    title: "Sencheq",
    result: "Stellar Buildathon Ghana entry",
    summary:
      "Cheques you send by link, with USDC in a Soroban escrow. No placement claimed.",
  },
  {
    date: "2026",
    kind: "built",
    title: "OPAL",
    result: "Built for Zurich x MAS Global FinTech Hackcelerator 2026",
    summary: "Programme entry, not a placement.",
  },
  {
    date: "Feb 2026",
    kind: "built",
    title: "Bazaar",
    result: "Built in the BCH-1 Hackcelerator window",
    summary: "Tested on BCH Chipnet. No placement claimed.",
  },
  {
    date: "Dec 2025",
    kind: "win",
    title: "AgentOS-Web3",
    result: "ChainGPT bounty, 3rd, $3,000 · Unibase Labs, 500 USDT",
    summary: "Quack AI Autumn Camp. Built with Henry Sam Marfo.",
    proofLabel: "Quack AI · 23 Dec 2025",
    proofHref: "https://x.com/QuackAI_AI/status/2003473239708967178",
  },
  {
    date: "Oct 2025",
    kind: "built",
    title: "LatinBridge",
    result: "Submitted to LATIN HACK 2025",
    summary:
      "Blockchain lead, as credited on DoraHacks. Built with Henry Sam Marfo. No win claimed.",
  },
  {
    date: "3 to 6 Sep 2025",
    kind: "built",
    title: "TapNGo Pay",
    result: "ETHAccra Hackathon 2025, team owner",
    summary:
      "NFC and QR payments concept for Ghana, University of Ghana, Legon. No prize claimed.",
    proofHref:
      "https://taikai.network/en/ethaccra/hackathons/Hackathon2025/projects/cmf839d6h0118po3lk5f5om6w/idea",
    proofLabel: "Taikai project",
  },
];

export const events: EventItem[] = [
  {
    org: "Zcash Ghana",
    role: "Listed co-host",
    title: "Privacy Meets Payments · ATU",
    when: "12 Dec 2026",
    day: "12",
    monthYear: "Dec 2026",
    where: "Accra Technical University",
    summary: "Upcoming meetup with Zcash Ghana.",
    href: "https://luma.com/user/usr-hiXt6PSWFBA0wn2",
    linkLabel: "Luma profile",
    upcoming: true,
  },
  {
    org: "Binance",
    role: "Host",
    title: "Binance community meetup",
    when: "31 Oct 2026",
    day: "31",
    monthYear: "Oct 2026",
    where: "Accra Technical University",
    summary:
      "Hosted the Binance community meetup on the Accra Technical University campus.",
    photos: [
      {
        src: "/events/binance-01-group.webp",
        alt: "Group photo of attendees at the Binance community meetup hosted at Accra Technical University, 31 October 2026.",
      },
      {
        src: "/events/binance-02-workshop.webp",
        alt: "Participants talking around a table during the Binance community meetup at Accra Technical University, 31 October 2026.",
      },
      {
        src: "/events/binance-03-academy.webp",
        alt: "Attendees at a table with a Binance Academy banner during the community meetup at Accra Technical University, 31 October 2026.",
      },
      {
        src: "/events/binance-04-smiles.webp",
        alt: "Attendees smiling and holding a sign at the Binance community meetup at Accra Technical University, 31 October 2026.",
      },
    ],
  },
  {
    org: "Builders Circle",
    role: "Space",
    title: "Builders Circle Space",
    when: "30 Oct 2026",
    day: "30",
    monthYear: "Oct 2026",
    where: "X Space",
    summary: "Builders Circle Space.",
    href: "https://x.com/RoyaleAlaka/status/2116252363065528742",
    linkLabel: "Post",
  },
  {
    org: "Zcash Ghana",
    role: "Host on Luma",
    title: "Privacy Meets Payments",
    when: "1 Oct 2026",
    day: "1",
    monthYear: "Oct 2026",
    where: "Google Accra",
    summary:
      "Hybrid meetup on AI, privacy, zero-knowledge proofs and privacy-preserving payments. 91 registered, 48 attended.",
    href: "https://forum.zcashcommunity.com/t/zcash-ghana-october-2026-december-2026/57632",
    linkLabel: "Forum report",
    photos: [
      {
        src: "/events/zcash-01-banner.webp",
        alt: "Hosts and attendees standing with a Zcash Ghana banner at Privacy Meets Payments, Google Accra, 1 October 2026.",
      },
      {
        src: "/events/zcash-02-team.webp",
        alt: "A group standing in front of the Zcash Ghana banner at Privacy Meets Payments, Google Accra, 1 October 2026.",
      },
      {
        src: "/events/zcash-03-google.webp",
        alt: "Four attendees seated in front of the Google Accra Community Centre neon sign at Privacy Meets Payments, 1 October 2026.",
      },
      {
        src: "/events/zcash-04-hosts.webp",
        alt: "Two hosts seated in front of the Google Accra sign at Privacy Meets Payments, 1 October 2026.",
      },
    ],
  },
  {
    org: "Binance",
    role: "Present",
    title: "Binance Accra meetup",
    when: "19 Sep 2026",
    day: "19",
    monthYear: "Sep 2026",
    where: "Accra",
    summary: "Present at a Binance Accra meetup.",
    href: "https://x.com/RoyaleAlaka/status/2101371318629228900",
    linkLabel: "Post",
  },
  {
    org: "KudiWallet",
    role: "At ATU",
    title: "KudiWallet at Accra Technical University",
    when: "8 Aug 2026",
    day: "8",
    monthYear: "Aug 2026",
    where: "Accra Technical University",
    summary: "KudiWallet event at Accra Technical University.",
    href: "https://x.com/RoyaleAlaka/status/2085994263368597722",
    linkLabel: "Post",
  },
  {
    org: "Sui Network Ghana",
    role: "Sui DevRel",
    title: "Sui and Move bootcamp with Mysten Labs engineers",
    when: "11 to 15 Nov 2025",
    day: "11",
    monthYear: "Nov 2025",
    where: "Accra",
    summary:
      "Sui and Move bootcamp with Mysten Labs engineers, 11 to 15 November 2025.",
    href: "https://x.com/RoyaleAlaka/status/1988041948511563984",
    linkLabel: "Day 1 post",
  },
  {
    org: "Sui Network Ghana",
    role: "Sui DevRel",
    title: "Build With MOVE workshop",
    when: "27 to 28 Aug 2025",
    day: "27",
    monthYear: "Aug 2025",
    where: "Accra Technical University",
    summary: "Sui Ghana Build With MOVE workshop at Accra Technical University.",
    href: "https://x.com/RoyaleAlaka/status/1960321004665700470",
    linkLabel: "Post",
  },
  {
    org: "Sui Network Ghana",
    role: "Sui DevRel",
    title: "Sui Ghana meetup",
    when: "16 Jun 2025",
    day: "16",
    monthYear: "Jun 2025",
    where: "Accra",
    summary:
      "Sui Ghana meetup. Developer education, community engagement, hackathons and onboarding.",
    href: "https://x.com/RoyaleAlaka/status/1934449411498684641",
    linkLabel: "Post",
  },
];
