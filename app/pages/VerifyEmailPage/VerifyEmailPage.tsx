import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";

import { AuthLayout } from "~/components/AuthLayout/AuthLayout";
import { Button } from "~/components/Button/Button";
import { Reveal } from "~/components/Reveal/Reveal";
import { useLang } from "~/hooks/useLang";
import { useAuth } from "~/providers/AuthProvider";
import { useNotify } from "~/providers/NotifyProvider";
import styles from "./VerifyEmailPage.module.scss";

type VerificationStatus = "loading" | "success" | "error";

export const VerifyEmailPage = () => {
  const { content, buildHref } = useLang();
  const { verifyEmail, formatApiError } = useAuth();
  const { notify } = useNotify();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const page = content.pages.verifyEmail;
  const token = searchParams.get("token");

  const [status, setStatus] = useState<VerificationStatus>("loading");
  const [title, setTitle] = useState(page.status.loadingTitle);
  const [message, setMessage] = useState(page.status.loadingMessage);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    let active = true;

    const run = async () => {
      if (!token) {
        if (!active) return;
        setStatus("error");
        setTitle(page.status.missingTitle);
        setMessage(page.status.missingMessage);
        notify({
          type: "error",
          title: page.status.missingTitle,
          message: page.status.missingMessage,
        });
        return;
      }

      try {
        const response = await verifyEmail(token);
        if (!active) return;
        setStatus("success");
        setTitle(page.status.successTitle);
        setMessage(response || page.status.successMessage);
        notify({
          type: "success",
          title: page.status.successTitle,
          message: response || page.status.successMessage,
        });
      } catch (error) {
        if (!active) return;
        const parsed = formatApiError(error);
        setStatus("error");
        setTitle(page.status.errorTitle);
        setMessage(parsed.message || page.status.errorMessage);
        notify({
          type: "error",
          title: page.status.errorTitle,
          message: parsed.message || page.status.errorMessage,
        });
      }
    };

    void run();

    return () => {
      active = false;
    };
  }, [formatApiError, notify, page.status, token, verifyEmail]);

  const goToSignIn = () => {
    setIsRedirecting(true);
    navigate(buildHref("/login"));
  };

  const showSuccessAction = status === "success";
  const actionLabel =
    status === "success"
      ? page.content.primaryAction
      : page.content.retryAction;

  return (
    <Reveal as="div">
      <AuthLayout
        eyebrow={page.layout.eyebrow}
        heading={
          <>
            {page.layout.headingStart}{" "}
            <span className={styles.headingAccent}>
              {page.layout.headingAccent}
            </span>{" "}
            {page.layout.headingEnd}
          </>
        }
        subtitle={page.layout.subtitle}
        secureBlock={{
          title: page.layout.secureTitle,
          description: page.layout.secureDescription,
        }}
        formHeading={page.layout.formHeading}
        formSubtitle={page.layout.formSubtitle}
        footerText={page.layout.footerText}
        footerLinkLabel={page.layout.footerLinkLabel}
        footerLinkTo={buildHref("/login")}
        infoAriaLabel={page.layout.infoAriaLabel}
        formAriaLabel={page.layout.formAriaLabel}
      >
        <Reveal as="div" delay={120}>
          <div className={styles.content}>
            <div className={styles.statusCard}>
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
                    d="M16 24l5 5 11-12"
                    stroke="var(--cl-main)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h2 className={styles.statusTitle}>{title}</h2>
              <p className={styles.statusMessage}>{message}</p>
            </div>

            <div className={styles.actions}>
              <Button
                type="button"
                variant="primary"
                size="md"
                className={styles.primaryButton}
                onClick={goToSignIn}
                isLoading={isRedirecting}
              >
                {actionLabel}
              </Button>

              {showSuccessAction ? (
                <Link to={buildHref("/login")} className={styles.secondaryLink}>
                  {page.content.retryAction}
                </Link>
              ) : null}
            </div>
          </div>
        </Reveal>
      </AuthLayout>
    </Reveal>
  );
};
