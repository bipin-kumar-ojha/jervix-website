import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLocation } from "react-router-dom";
import DemoPreviewModal from "../components/DemoPreview/DemoPreviewModal";
import { extractUtmTracking, type UtmTrackingParams } from "../services/demoPreviewApi";

const DISMISSED_STORAGE_KEY = "jervix_demo_preview_dismissed";
const CONNECT_AUTO_OPEN_DELAY_MS = 3000;

type DemoPreviewContextValue = {
  isOpen: boolean;
  openModal: (customSource?: string) => void;
  closeModal: () => void;
  utm: UtmTrackingParams;
};

const DemoPreviewContext = createContext<DemoPreviewContextValue | null>(null);

export function DemoPreviewProvider({ children }: { children: ReactNode }) {
  const { pathname, search } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [sourceOverride, setSourceOverride] = useState<string | undefined>(undefined);

  const utm = useMemo(
    () => extractUtmTracking(search, pathname, sourceOverride),
    [search, pathname, sourceOverride]
  );

  const openModal = useCallback((customSource?: string) => {
    setSourceOverride(customSource);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setSourceOverride(undefined);
    try {
      window.sessionStorage.setItem(DISMISSED_STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  useEffect(() => {
    if (pathname !== "/connect") {
      return;
    }

    let isDismissed = false;
    try {
      isDismissed = window.sessionStorage.getItem(DISMISSED_STORAGE_KEY) === "true";
    } catch {
      isDismissed = false;
    }

    if (isDismissed) {
      return;
    }

    const timerId = window.setTimeout(() => {
      setIsOpen(true);
    }, CONNECT_AUTO_OPEN_DELAY_MS);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [pathname]);

  const value = useMemo<DemoPreviewContextValue>(
    () => ({
      isOpen,
      openModal,
      closeModal,
      utm,
    }),
    [isOpen, openModal, closeModal, utm]
  );

  return (
    <DemoPreviewContext.Provider value={value}>
      {children}
      <DemoPreviewModal />
    </DemoPreviewContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDemoPreview(): DemoPreviewContextValue {
  const context = useContext(DemoPreviewContext);
  if (!context) {
    throw new Error("useDemoPreview must be used within a DemoPreviewProvider");
  }
  return context;
}
