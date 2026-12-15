import { Navigate } from "react-router";
import { useAuth } from "~/providers/AuthProvider";
import { useLang } from "~/hooks/useLang";
import styles from "~/components/AuthLayout/AuthLayout.module.scss";

export function GuestOnly({ children }: { children: React.ReactNode }) {
  const { status, isAuthenticated } = useAuth();
  const { buildHref } = useLang();

  if (status === "loading") {
    return (
      <main className={styles.page}>
        <div className={styles.loaderWrap} aria-busy="true" aria-live="polite">
          <div className={styles.loader} aria-hidden="true" />
        </div>
      </main>
    );
  }

  if (isAuthenticated) return <Navigate to={buildHref("/")} replace />;

  return <>{children}</>;
}
