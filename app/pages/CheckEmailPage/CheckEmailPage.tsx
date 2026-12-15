import { useMemo, useState } from "react";
import { useLocation, Link } from "react-router";

import { AuthLayout } from "~/components/AuthLayout/AuthLayout";
import { Reveal } from "~/components/Reveal/Reveal";
import { useLang } from "~/hooks/useLang";
import { useAuth } from "~/providers/AuthProvider";
import { useNotify } from "~/providers/NotifyProvider";
import styles from "./CheckEmailPage.module.scss";

export const CheckEmailPage = () => {
  const { content, buildHref } = useLang();
  const { resendVerification, forgotPassword, formatApiError } = useAuth();
  const { notify } = useNotify();
  const [isSending, setIsSending] = useState(false);
  const page = content.pages.checkEmail;
  const location = useLocation();
  const locationState = location.state as {
    email?: string;
    mode?: "verify" | "reset";
  } | null;
  const email = locationState?.email ?? page.content.fallbackEmail;
  const mode = useMemo(() => locationState?.mode ?? "reset", [locationState]);
  const formSubtitle = page.layout.formSubtitleTemplate.replace(
    "{email}",
    email,
  );

  const handleResend = async () => {
    if (!email || email === page.content.fallbackEmail) {
      notify({
        type: "info",
        title: "Email required",
        message: "Go to password recovery and enter your email first.",
      });
      return;
    }

    setIsSending(true);
    try {
      const message =
        mode === "verify"
          ? await resendVerification(email)
          : await forgotPassword(email);
      notify({ type: "success", title: "Email sent", message });
    } catch (error) {
      const parsed = formatApiError(error);
      notify({ type: "error", title: parsed.title, message: parsed.message });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Reveal as="div" delay={40}>
      <AuthLayout
        eyebrow={page.layout.eyebrow}
        heading={
          <>
            {page.layout.headingStart}{" "}
            <span className={styles.headingAccent}>
              {page.layout.headingAccent}
            </span>
          </>
        }
        subtitle={page.layout.subtitle}
        secureBlock={{
          title: page.layout.secureTitle,
          description: page.layout.secureDescription,
        }}
        formHeading={page.layout.formHeading}
        formSubtitle={formSubtitle}
        footerText={page.layout.footerText}
        footerLinkLabel={page.layout.footerLinkLabel}
        footerLinkTo={buildHref("/login")}
        infoAriaLabel={page.layout.infoAriaLabel}
        formAriaLabel={page.layout.formAriaLabel}
      >
        <Reveal as="div" delay={120}>
          <div className={styles.content}>
            <div className={styles.iconWrap} aria-hidden="true">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  width="48"
                  height="48"
                  rx="12"
                  fill="var(--cl-main)"
                  fillOpacity="0.12"
                />
                <path
                  d="M10 16a2 2 0 0 1 2-2h24a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V16Z"
                  stroke="var(--cl-main)"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M10 17l14 10 14-10"
                  stroke="var(--cl-main)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className={styles.hint}>
              {page.content.hintStart}{" "}
              <button
                type="button"
                className={styles.resendLink}
                onClick={handleResend}
                disabled={isSending}
              >
                {isSending ? "Sending..." : page.content.hintLink}
              </button>
              .
            </p>

            <div className={styles.submitRow}>
              <Link
                to={buildHref("/login")}
                className={styles.backButton}
                aria-label={page.content.backToSignInAria}
              >
                {page.content.backToSignIn}
              </Link>
            </div>
          </div>
        </Reveal>
      </AuthLayout>
    </Reveal>
  );
};
