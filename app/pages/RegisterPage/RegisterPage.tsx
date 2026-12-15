import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";

import { AuthLayout } from "~/components/AuthLayout/AuthLayout";
import { Button } from "~/components/Button/Button";
import { Input } from "~/components/Input/Input";
import { EyeIcon } from "~/components/EyeIcon/EyeIcon";
import { Reveal } from "~/components/Reveal/Reveal";
import { useLang } from "~/hooks/useLang";
import { splitName, useAuth } from "~/providers/AuthProvider";
import { useNotify } from "~/providers/NotifyProvider";
import styles from "./RegisterPage.module.scss";

const PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{10,128}$/;

interface RegisterFormState {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
}

interface RegisterFormErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  agreeToTerms?: string;
}

export const RegisterPage = () => {
  const { content, buildHref } = useLang();
  const { register, formatApiError } = useAuth();
  const { notify } = useNotify();
  const navigate = useNavigate();
  const page = content.pages.register;

  const validateForm = (values: RegisterFormState): RegisterFormErrors => {
    const errors: RegisterFormErrors = {};

    if (!values.fullName.trim()) {
      errors.fullName = page.errors.fullNameRequired;
    } else if (values.fullName.trim().length < 2) {
      errors.fullName = page.errors.fullNameMin;
    }

    if (!values.email.trim()) {
      errors.email = page.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = page.errors.emailInvalid;
    }

    if (!values.password) {
      errors.password = page.errors.passwordRequired;
    } else if (!PASSWORD.test(values.password)) {
      errors.password = page.errors.passwordPattern;
    }

    if (!values.confirmPassword) {
      errors.confirmPassword = page.errors.confirmRequired;
    } else if (values.confirmPassword !== values.password) {
      errors.confirmPassword = page.errors.confirmMismatch;
    }

    if (!values.agreeToTerms) {
      errors.agreeToTerms = page.errors.agreeRequired;
    }

    return errors;
  };

  const [form, setForm] = useState<RegisterFormState>({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState<RegisterFormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState<
    Partial<Record<keyof RegisterFormState, boolean>>
  >({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (
      touched[name as keyof RegisterFormState] &&
      errors[name as keyof RegisterFormErrors]
    ) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const fieldErrors = validateForm(form);
    if (fieldErrors[name as keyof RegisterFormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name as keyof RegisterFormErrors],
      }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const allTouched = Object.fromEntries(
      Object.keys(form).map((k) => [k, true]),
    ) as Partial<Record<keyof RegisterFormState, boolean>>;
    setTouched(allTouched);

    const fieldErrors = validateForm(form);

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      const { firstName, lastName } = splitName(form.fullName);
      await register({
        email: form.email.trim(),
        password: form.password,
        passwordConfirmation: form.confirmPassword,
        firstName,
        lastName,
      });
      notify({
        type: "success",
        title: "Account created",
        message: "Check your email to verify your account.",
      });
      navigate(buildHref("/check-email"), {
        state: { email: form.email.trim(), mode: "verify" },
      });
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
        <Reveal as="div">
          <form
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
            aria-label={page.layout.formLabel}
          >
            <Input
              label={page.form.fullNameLabel}
              type="text"
              name="fullName"
              id="register-full-name"
              autoComplete="name"
              placeholder={page.form.fullNamePlaceholder}
              value={form.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.fullName}
              disabled={isLoading}
              required
            />

            <Input
              label={page.form.emailLabel}
              type="email"
              name="email"
              id="register-email"
              autoComplete="email"
              placeholder={page.form.emailPlaceholder}
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.email}
              disabled={isLoading}
              required
            />

            <Input
              label={page.form.passwordLabel}
              type={showPassword ? "text" : "password"}
              name="password"
              id="register-password"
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
              id="register-confirm-password"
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

            <div className={styles.agreeRow}>
              <label
                className={[
                  styles.checkboxLabel,
                  errors.agreeToTerms ? styles.checkboxLabelError : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <input
                  className={styles.checkbox}
                  type="checkbox"
                  name="agreeToTerms"
                  checked={form.agreeToTerms}
                  onChange={handleChange}
                  disabled={isLoading}
                  aria-describedby={
                    errors.agreeToTerms ? "agree-error" : undefined
                  }
                />
                <span className={styles.checkboxCustom} aria-hidden="true" />
                <span className={styles.checkboxText}>
                  {page.form.agreeLead}{" "}
                  <Link to={buildHref("/terms")} className={styles.policyLink}>
                    {page.form.terms}
                  </Link>{" "}
                  {page.form.agreeMiddle}{" "}
                  <Link
                    to={buildHref("/privacy")}
                    className={styles.policyLink}
                  >
                    {page.form.privacy}
                  </Link>
                </span>
              </label>

              {errors.agreeToTerms ? (
                <span
                  id="agree-error"
                  className={styles.agreeError}
                  role="alert"
                >
                  {errors.agreeToTerms}
                </span>
              ) : null}
            </div>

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
