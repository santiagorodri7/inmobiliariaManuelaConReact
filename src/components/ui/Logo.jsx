import { Link } from "react-router-dom";
import { useI18n } from "../../i18n/I18nContext.jsx";

export default function Logo({ variant = "dark", compact = false }) {
  const { t } = useI18n();
  return (
    <Link
      to="/"
      className={`brand brand--${variant}${compact ? " brand--compact" : ""}`}
      aria-label={t("accessibility.logoHome")}
    >
      <span className="brand-mark" aria-hidden="true">
      <img src="/img/LOGO.png" alt="Logo" className="brand-logo" />
      </span>
      <span className="brand-copy">
        <span className="brand-name">Manuela Bermúdez Realtor</span>
        <span className="brand-sub">{t("site.role")}</span>
      </span>
    </Link>
  );
}
