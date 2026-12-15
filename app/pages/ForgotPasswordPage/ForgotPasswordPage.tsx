import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router";

import { AuthLayout } from "~/components/AuthLayout/AuthLayout";
import { Button } from "~/components/Button/Button";
import { Input } from "~/components/Input/Input";
import { useLang } from "~/hooks/useLang";
import { useAuth } from "~/providers/AuthProvider";
import { useNotify } from "~/providers/NotifyProvider";
import styles from "./ForgotPasswordPage.module.scss";

interface ForgotPasswordFormState {
  email: string;
}

interface ForgotPasswordFormErrors {
  email?: string;
}

export const ForgotPasswordPage = () => {
  const { content, buildHref } = useLang();
  const { forgotPassword, formatApiError } = useAuth();
  const { notify } = useNotify();
  const page = content.pages.forgotPassword;

  const validateForm = (
    values: ForgotPasswordFormState,
  ): ForgotPasswordFormErrors => {
    const errors: ForgotPasswordFormErrors = {};

    if (!values.email.trim()) {
      errors.email = page.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = page.errors.emailInvalid;
    }

    return errors;
  };

  const navigate = useNavigate();
  const [form, setForm] = useState<ForgotPasswordFormState>({ email: "" });
  const [errors, setErrors] = useState<ForgotPasswordFormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState<{ email?: boolean }>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (
      touched[name as keyof typeof touched] &&
      errors[name as keyof ForgotPasswordFormErrors]
    ) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const fieldErrors = validateForm(form);
    if (fieldErrors[name as keyof ForgotPasswordFormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name as keyof ForgotPasswordFormErrors],
      }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTouched({ email: true });
    const fieldErrors = validateForm(form);

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      const message = await forgotPassword(form.email.trim());
      notify({ type: "success", title: "Email sent", message });
      navigate(buildHref("/check-email"), {
        state: { email: form.email.trim(), mode: "reset" },
      });
    } catch (error) {
      const parsed = formatApiError(error);
      notify({ type: "error", title: parsed.title, message: parsed.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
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
      <form
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
        aria-label={page.layout.formLabel}
      >
        <Input
          label={page.form.emailLabel}
          type="email"
          name="email"
          id="forgot-email"
          autoComplete="email"
          placeholder={page.form.emailPlaceholder}
          value={form.email}
          onChange={handleChange}
          onBlur={handleBlur}
          error={errors.email}
          disabled={isLoading}
          required
        />

        <div className={styles.submitRow}>
          <Button
            type="submit"
            variant="primary"
            size="md"
            className={styles.submitButton}
            isLoading={isLoading}
            aria-label={page.form.submitAria}
          >
            {page.form.submit}
          </Button>
        </div>
      </form>
    </AuthLayout>
  );
};
