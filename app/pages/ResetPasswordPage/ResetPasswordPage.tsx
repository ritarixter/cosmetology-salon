import { useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router";

import { AuthLayout } from "~/components/AuthLayout/AuthLayout";
import { Button } from "~/components/Button/Button";
import { Input } from "~/components/Input/Input";
import { EyeIcon } from "~/components/EyeIcon/EyeIcon";
import { Reveal } from "~/components/Reveal/Reveal";
import { useLang } from "~/hooks/useLang";
import { useAuth } from "~/providers/AuthProvider";
import { useNotify } from "~/providers/NotifyProvider";
import styles from "./ResetPasswordPage.module.scss";

interface ResetPasswordFormState {
  password: string;
  confirmPassword: string;
}

interface ResetPasswordFormErrors {
  password?: string;
  confirmPassword?: string;
}

export const ResetPasswordPage = () => {
  const { content, buildHref } = useLang();
  const { resetPassword, formatApiError } = useAuth();
  const { notify } = useNotify();
  const page = content.pages.resetPassword;

  const validateForm = (
    values: ResetPasswordFormState,
  ): ResetPasswordFormErrors => {
    const errors: ResetPasswordFormErrors = {};

    if (!values.password) {
      errors.password = page.errors.passwordRequired;
    } else if (values.password.length < 8) {
      errors.password = page.errors.passwordMin;
    }

    if (!values.confirmPassword) {
      errors.confirmPassword = page.errors.confirmRequired;
    } else if (values.confirmPassword !== values.password) {
      errors.confirmPassword = page.errors.confirmMismatch;
    }

    return errors;
  };

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const [form, setForm] = useState<ResetPasswordFormState>({
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<ResetPasswordFormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState<
    Partial<Record<keyof ResetPasswordFormState, boolean>>
  >({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    if (
      touched[name as keyof ResetPasswordFormState] &&
      errors[name as keyof ResetPasswordFormErrors]
    ) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const fieldErrors = validateForm(form);
    if (fieldErrors[name as keyof ResetPasswordFormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name as keyof ResetPasswordFormErrors],
      }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTouched({ password: true, confirmPassword: true });
    const fieldErrors = validateForm(form);

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      if (!token) {
        notify({
          type: "error",
          title: "Invalid link",
          message: "Reset token is missing. Request a new reset email.",
        });
        return;
      }

      const message = await resetPassword({
        token,
        password: form.password,
        passwordConfirmation: form.confirmPassword,
      });
      notify({ type: "success", title: "Password updated", message });
      navigate(buildHref("/login"));
    } catch (error) {
      const parsed = formatApiError(error);
      notify({ type: "error", title: parsed.title, message: parsed.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Reveal as="div">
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
        formSubtitle={page.layout.formSubtitle}
        footerText={page.layout.footerText}
        footerLinkLabel={page.layout.footerLinkLabel}
        footerLinkTo={buildHref("/login")}
        infoAriaLabel={page.layout.infoAriaLabel}
        formAriaLabel={page.layout.formAriaLabel}
      >
        <Reveal as="div" delay={120}>
          <form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
            aria-label={page.layout.formLabel}
          >
            <Input
              label={page.form.passwordLabel}
              type={showPassword ? "text" : "password"}
              name="password"
              id="reset-password"
              autoComplete="new-password"
              placeholder={page.form.passwordPlaceholder}
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.password}
              disabled={isLoading}
              required
              icon={<EyeIcon open={showPassword} />}
              onIconClick={() => setShowPassword((v) => !v)}
            />

            <Input
              label={page.form.confirmLabel}
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              id="reset-confirm-password"
              autoComplete="new-password"
              placeholder={page.form.confirmPlaceholder}
              value={form.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.confirmPassword}
              disabled={isLoading}
              required
              icon={<EyeIcon open={showConfirmPassword} />}
              onIconClick={() => setShowConfirmPassword((v) => !v)}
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
        </Reveal>
      </AuthLayout>
    </Reveal>
  );
};
