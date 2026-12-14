import type { BuildCategoryId, BuildExampleIconName } from "./connectData";

export function TabCategoryIcon({ name }: { name: BuildCategoryId }) {
  if (name === "saas") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M3 9h18M9 9v11" />
      </svg>
    );
  }

  if (name === "ai") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z" />
        <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19V5M4 15l4.5-4 3.5 3 7-7M15 7h4v4" />
    </svg>
  );
}

export function BuildExampleIcon({ name }: { name: BuildExampleIconName }) {
  switch (name) {
    case "crm":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
          <circle cx="17.5" cy="9.5" r="2.5" />
          <path d="M16.5 19h4a4 4 0 0 0-3-3.8" />
        </svg>
      );
    case "booking":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
          <path d="M8 3v4M16 3v4M3.5 10h17M9.5 15l2 2 3.5-3.5" />
        </svg>
      );
    case "invoice":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 3.5h12v17l-2.5-1.6L13 20.5l-2.5-1.6L8 20.5 6 19V3.5Z" />
          <path d="M9 8.5h6M9 12h6M9 15.5h3.5" />
        </svg>
      );
    case "dashboard":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="4" width="7.5" height="7" rx="1.5" />
          <rect x="13" y="4" width="7.5" height="4.5" rx="1.5" />
          <rect x="13" y="10.5" width="7.5" height="9.5" rx="1.5" />
          <rect x="3.5" y="13" width="7.5" height="7" rx="1.5" />
        </svg>
      );
    case "chatbot":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 6.5h14a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2H9l-4.5 3v-3H5a2 2 0 0 1-2-2V8.5a2 2 0 0 1 2-2Z" />
          <circle cx="9" cy="12.2" r="1" />
          <circle cx="12" cy="12.2" r="1" />
          <circle cx="15" cy="12.2" r="1" />
        </svg>
      );
    case "followup":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z" />
        </svg>
      );
    case "assistant":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4.5 13a7.5 7.5 0 0 1 15 0" />
          <rect x="3.5" y="13" width="3.5" height="5.5" rx="1.5" />
          <rect x="17" y="13" width="3.5" height="5.5" rx="1.5" />
          <path d="M18.5 18.5A3.5 3.5 0 0 1 15 21h-2.5" />
        </svg>
      );
    case "reports":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 3.5h8.5L19 8v12.5H6V3.5Z" />
          <path d="M14 3.5V8.5h5M9 17v-3M12 17v-5M15 17v-2" />
        </svg>
      );
    case "funnel":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3.5 5h17l-6.5 7.5v6l-4 2v-8L3.5 5Z" />
        </svg>
      );
    case "seo":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6" />
          <path d="m15 15 5.5 5.5M8 10.5h5M10.5 8v5" />
        </svg>
      );
    case "ads":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 13.5V9.5l11-4v12l-11-4Z" />
          <path d="M15 11.5h1.5a2.5 2.5 0 0 1 0 5H15M7 14.5l1.5 5h2.5l-1.5-4.5" />
        </svg>
      );
    case "broadcast":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 4 10 14M21 4l-6.5 16-4-6.5L4 9.5 21 4Z" />
        </svg>
      );
  }
}

export function WhyIcon({
  name,
}: {
  name: "pricing" | "speed" | "support";
}) {
  if (name === "pricing") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2v20M17 6.5c0-1.9-2.2-3.5-5-3.5S7 4.6 7 6.5 9.2 10 12 10s5 1.6 5 3.5S14.8 17 12 17s-5-1.6-5-3.5" />
      </svg>
    );
  }

  if (name === "speed") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3a8 8 0 0 0-8 8v4a3 3 0 0 0 3 3h1v-6H5.5M12 3a8 8 0 0 1 8 8v4a3 3 0 0 1-3 3h-1v-6h2.5M12 18v3h4" />
    </svg>
  );
}

export function ServiceIcon({
  name,
}: {
  name: "web" | "mobile" | "saas" | "ai" | "marketing" | "design";
}) {
  switch (name) {
    case "web":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M3 9h18M8 14l-2 2 2 2M16 14l2 2-2 2M13 13l-2 6" />
        </svg>
      );
    case "mobile":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
          <path d="M10.5 18.5h3" />
        </svg>
      );
    case "saas":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 18a4 4 0 0 1-.8-7.9A5.5 5.5 0 0 1 17 8.5a3.8 3.8 0 0 1 .5 7.5H7Z" />
          <path d="M9 14l3-3 3 3M12 11v7" />
        </svg>
      );
    case "ai":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case "marketing":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 19V5M4 16l5-4.5 4 3 7-7.5M16 7h4v4" />
        </svg>
      );
    case "design":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3 4 7.5 12 12l8-4.5L12 3Z" />
          <path d="M4 12l8 4.5 8-4.5M4 16.5 12 21l8-4.5" />
        </svg>
      );
  }
}

export function ActionIcon({
  name,
}: {
  name: "phone" | "whatsapp" | "mail" | "download" | "arrow" | "check" | "server";
}) {
  switch (name) {
    case "phone":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6.8 4.5 9.6 3.7l2 4.1-1.7 1.4a12.5 12.5 0 0 0 4.9 4.9l1.4-1.7 4.1 2-.8 2.8c-.3 1-1.3 1.7-2.4 1.5C10.8 17.6 6.4 13.2 5.3 6.9c-.2-1.1.5-2.1 1.5-2.4Z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5Z" />
          <path d="M9.4 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.1.1-.1.3 0 .5a6.8 6.8 0 0 0 2.6 2.2c.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.3.4.5 0 .6-.4 1.3-1 1.5-.7.2-1.7.2-3.2-.5a9.4 9.4 0 0 1-3.9-3.6c-.8-1.3-.9-2.3-.4-3.1Z" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
          <path d="m4.5 7 7.5 5.8L19.5 7" />
        </svg>
      );
    case "download":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />
        </svg>
      );
    case "arrow":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "check":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m5 12.5 4.2 4.2L19 7" />
        </svg>
      );
    case "server":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="6.5" rx="1.8" />
          <rect x="3.5" y="13.5" width="17" height="6.5" rx="1.8" />
          <circle cx="7.5" cy="7.25" r="1" />
          <circle cx="7.5" cy="16.75" r="1" />
        </svg>
      );
  }
}
