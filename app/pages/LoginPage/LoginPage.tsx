import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";

import { AuthLayout } from "~/components/AuthLayout/AuthLayout";
import { Button } from "~/components/Button/Button";
import { Input } from "~/components/Input/Input";
import { EyeIcon } from "~/components/EyeIcon/EyeIcon";
import { Reveal } from "~/components/Reveal/Reveal";
import { useLang } from "~/hooks/useLang";
import { useAuth } from "~/providers/AuthProvider";
import { useNotify } from "~/providers/NotifyProvider";
import styles from "./LoginPage.module.scss";

interface LoginFormState {
  email: string;
  password: string;
  rememberMe: boolean;
}

interface LoginFormErrors {
  email?: string;
  password?: string;
}

export const LoginPage = () => {
  const { content, buildHref } = useLang();
  const { login, formatApiError } = useAuth();
  const { notify } = useNotify();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const page = content.pages.login;

  const validateForm = (values: LoginFormState): LoginFormErrors => {
    const errors: LoginFormErrors = {};

    if (!values.email.trim()) {
      errors.email = page.errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = page.errors.emailInvalid;
    }

    if (!values.password) {
      errors.password = page.errors.passwordRequired;
    }

    return errors;
  };

  const [form, setForm] = useState<LoginFormState>({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [touched, setTouched] = useState<{
    email?: boolean;
    password?: boolean;
  }>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (
      touched[name as keyof typeof touched] &&
      errors[name as keyof LoginFormErrors]
    ) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (e: ChangeEvent<HTMLInputElement>) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));

    const fieldErrors = validateForm(form);
    if (fieldErrors[name as keyof LoginFormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: fieldErrors[name as keyof LoginFormErrors],
      }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setTouched({ email: true, password: true });
    const fieldErrors = validateForm(form);

    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsLoading(true);

    try {
      await login(
        { email: form.email.trim(), password: form.password },
        { rememberMe: form.rememberMe },
      );
      const redirect = searchParams.get("redirect");
      navigate(redirect || buildHref("/"));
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
        footerLinkTo={buildHref("/register")}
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
              label={page.form.emailLabel}
              type="email"
              name="email"
              id="login-email"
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
              id="login-password"
              autoComplete="current-password"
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

            <div className={styles.row}>
              <label className={styles.checkboxLabel}>
                <input
                  className={styles.checkbox}
                  type="checkbox"
                  name="rememberMe"
                  checked={form.rememberMe}
                  onChange={handleChange}
                  disabled={isLoading}
                />
                <span className={styles.checkboxCustom} aria-hidden="true" />
                <span className={styles.checkboxText}>
                  {page.form.rememberMe}
                </span>
              </label>

              <Link
                to={buildHref("/forgot-password")}
                className={styles.forgotLink}
                tabIndex={isLoading ? -1 : 0}
              >
                {page.form.forgotPassword}
              </Link>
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
