import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import styles from "./NotifyProvider.module.scss";

type NotifyType = "error" | "success" | "info";

interface NotifyItem {
  id: string;
  type: NotifyType;
  title: string;
  message?: string;
}

interface NotifyPayload {
  type?: NotifyType;
  title: string;
  message?: string;
}

interface NotifyContextValue {
  notify: (payload: NotifyPayload) => void;
  dismiss: (id: string) => void;
}

const NotifyContext = createContext<NotifyContextValue | null>(null);

export function NotifyProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<NotifyItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const notify = useCallback(
    (payload: NotifyPayload) => {
      const id = crypto.randomUUID();
      const next: NotifyItem = {
        id,
        type: payload.type ?? "info",
        title: payload.title,
        message: payload.message,
      };

      setItems((prev) => [...prev, next]);

      window.setTimeout(() => {
        dismiss(id);
      }, 5000);
    },
    [dismiss],
  );

  const value = useMemo<NotifyContextValue>(
    () => ({ notify, dismiss }),
    [notify, dismiss],
  );

  return (
    <NotifyContext.Provider value={value}>
      {children}
      <NotifyCenter items={items} onDismiss={dismiss} />
    </NotifyContext.Provider>
  );
}

function NotifyCenter({
  items,
  onDismiss,
}: {
  items: NotifyItem[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div className={styles.root} aria-live="polite" aria-atomic="true">
      {items.map((item) => (
        <div
          key={item.id}
          className={`${styles.item} ${styles[item.type]}`}
          role="status"
        >
          <div className={styles.content}>
            <p className={styles.title}>{item.title}</p>
            {item.message ? (
              <p className={styles.message}>{item.message}</p>
            ) : null}
          </div>
          <button
            type="button"
            className={styles.close}
            onClick={() => onDismiss(item.id)}
            aria-label="Close notification"
          >
            x
          </button>
        </div>
      ))}
    </div>
  );
}

export function useNotify() {
  const context = useContext(NotifyContext);
  if (!context) {
    throw new Error("useNotify must be used inside NotifyProvider");
  }
  return context;
}
