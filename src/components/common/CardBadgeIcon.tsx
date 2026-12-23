export type CardIconName =
  | "template"
  | "users"
  | "upload"
  | "chart"
  | "briefcase"
  | "cpu"
  | "utensils"
  | "graduation"
  | "building"
  | "bag"
  | "qr"
  | "calendar"
  | "star"
  | "shield"
  | "bolt"
  | "check"
  | "chat"
  | "layers"
  | "rocket"
  | "book"
  | "sparkles"
  | "help";

interface CardBadgeIconProps {
  name: CardIconName;
  size?: number;
}

export default function CardBadgeIcon({ name, size = 18 }: CardBadgeIconProps) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.85,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "template":
      return (
        <svg {...shared}>
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9.5h18M9 9.5V20" />
        </svg>
      );
    case "users":
      return (
        <svg {...shared}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="3.5" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.85M16.5 3.65a3.5 3.5 0 0 1 0 6.7" />
        </svg>
      );
    case "upload":
      return (
        <svg {...shared}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <path d="M17 8l-5-5-5 5M12 3v12" />
        </svg>
      );
    case "chart":
      return (
        <svg {...shared}>
          <path d="M4 19h16M7 15v-4M12 15V7M17 15v-7" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...shared}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <path d="M3 12.5h18" />
        </svg>
      );
    case "cpu":
      return (
        <svg {...shared}>
          <rect x="6" y="6" width="12" height="12" rx="2" />
          <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
          <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
        </svg>
      );
    case "utensils":
      return (
        <svg {...shared}>
          <path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18" />
          <path d="M16 3v18M16 3c2.8 0 4 2.2 4 5.5S18.8 13 16 13" />
        </svg>
      );
    case "graduation":
      return (
        <svg {...shared}>
          <path d="M22 10 12 5 2 10l10 5 10-5Z" />
          <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 10v5" />
        </svg>
      );
    case "building":
      return (
        <svg {...shared}>
          <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 10h2a2 2 0 0 1 2 2v9M2 21h20" />
          <path d="M8 7h2M12 7h1M8 11h2M12 11h1M8 15h2M12 15h1" />
        </svg>
      );
    case "bag":
      return (
        <svg {...shared}>
          <path d="M6 7h12l1 13H5L6 7Z" />
          <path d="M9 7a3 3 0 0 1 6 0" />
        </svg>
      );
    case "qr":
      return (
        <svg {...shared}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <path d="M14 14h3v3h-3zM19 14h2v2M14 19h2v2M18 19h3v2" />
        </svg>
      );
    case "calendar":
      return (
        <svg {...shared}>
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M16 3v4M8 3v4M3 10h18" />
        </svg>
      );
    case "star":
      return (
        <svg {...shared}>
          <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.8-5.4 2.8 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
        </svg>
      );
    case "shield":
      return (
        <svg {...shared}>
          <path d="M12 3 4.5 6v5.5c0 4.8 3.2 9.1 7.5 10.5 4.3-1.4 7.5-5.7 7.5-10.5V6L12 3Z" />
          <path d="m9.2 12 2 2 3.8-4" />
        </svg>
      );
    case "bolt":
      return (
        <svg {...shared}>
          <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
        </svg>
      );
    case "check":
      return (
        <svg {...shared}>
          <path d="M5 12.5 9.5 17 19 7" />
        </svg>
      );
    case "chat":
      return (
        <svg {...shared}>
          <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.2A8.5 8.5 0 1 1 21 11.5Z" />
        </svg>
      );
    case "layers":
      return (
        <svg {...shared}>
          <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
          <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
        </svg>
      );
    case "rocket":
      return (
        <svg {...shared}>
          <path d="M14 4c3 0 6 3 6 6-3 3-6.5 5-9.5 6L7 12.5C8 9.5 10 6 14 4Z" />
          <path d="M7 12.5 4 13l-1 3 3-1 .5-3M11.5 16l.5 3 3-1-.5-3" />
          <circle cx="14.5" cy="9.5" r="1.2" />
        </svg>
      );
    case "book":
      return (
        <svg {...shared}>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5Z" />
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        </svg>
      );
    case "sparkles":
      return (
        <svg {...shared}>
          <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
          <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
        </svg>
      );
    case "help":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.6 9.5a2.5 2.5 0 0 1 4.7 1.2c0 1.6-2.3 2.1-2.3 3.4" />
          <circle cx="12" cy="17.2" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
