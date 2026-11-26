import { X, Globe, Moon, Volume2, Type } from "lucide-react";
import { useApp, type FontSizeMode, type LanguageCode } from "../context/AppContext";

export default function AccessibilityModal() {
  const {
    isAccessibilityOpen,
    setIsAccessibilityOpen,
    language,
    setLanguage,
    theme,
    toggleDarkMode,
    voiceEnabled,
    toggleVoice,
    speakText,
    fontSize,
    setFontSize,
    t,
  } = useApp();

  if (!isAccessibilityOpen) return null;

  const isDark = theme === "dark";

  const fontSizes: { id: FontSizeMode; label: string }[] = [
    { id: "small", label: t.fontSmall },
    { id: "medium", label: t.fontMedium },
    { id: "large", label: t.fontLarge },
  ];

  const languages: { code: LanguageCode; label: string }[] = [
    { code: "es", label: "Español" },
    { code: "en", label: "English" },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.accessibilityTitle}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "430px",
          backgroundColor: "var(--bg-surface)",
          color: "var(--text-primary)",
          borderTopLeftRadius: "20px",
          borderTopRightRadius: "20px",
          padding: "20px",
          border: "1px solid var(--border-color)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h2 style={{ fontSize: "1.1rem", fontWeight: 700 }}>{t.accessibilityTitle}</h2>
          <button
            type="button"
            onClick={() => setIsAccessibilityOpen(false)}
            aria-label={t.close}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-primary)",
              cursor: "pointer",
              padding: "4px",
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Botón Activar / Desactivar: Modo claro / oscuro */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid var(--border-color)",
            marginBottom: "12px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600 }}>
            <Moon size={18} color="var(--brand-primary)" />
            <span>{t.darkModeLabel}</span>
          </div>
          <button
            type="button"
            aria-pressed={isDark}
            onClick={toggleDarkMode}
            style={{
              padding: "7px 14px",
              borderRadius: "999px",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "0.82rem",
              border: isDark ? "none" : "1px solid var(--border-color)",
              backgroundColor: isDark ? "var(--brand-primary)" : "var(--bg-subtle)",
              color: isDark ? "#ffffff" : "var(--text-primary)",
            }}
          >
            {isDark ? t.activated : t.deactivated}
          </button>
        </div>

        {/* Botón Activar / Desactivar: Lectura por voz */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid var(--border-color)",
            marginBottom: "14px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600 }}>
            <Volume2 size={18} color="var(--brand-primary)" />
            <span>{t.voiceLabel}</span>
          </div>
          <button
            type="button"
            aria-pressed={voiceEnabled}
            onClick={toggleVoice}
            style={{
              padding: "7px 14px",
              borderRadius: "999px",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "0.82rem",
              border: voiceEnabled ? "none" : "1px solid var(--border-color)",
              backgroundColor: voiceEnabled ? "var(--brand-primary)" : "var(--bg-subtle)",
              color: voiceEnabled ? "#ffffff" : "var(--text-primary)",
            }}
          >
            {voiceEnabled ? t.activated : t.deactivated}
          </button>
        </div>

        {/* Tamaño de letra: Pequeño / Mediano / Grande */}
        <div style={{ marginBottom: "14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", fontWeight: 600 }}>
            <Type size={18} color="var(--brand-primary)" />
            <span>{t.fontSizeLabel}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px" }}>
            {fontSizes.map((sizeOpt) => (
              <button
                key={sizeOpt.id}
                type="button"
                aria-pressed={fontSize === sizeOpt.id}
                onClick={() => {
                  setFontSize(sizeOpt.id);
                  speakText(`${t.fontSizeLabel}: ${sizeOpt.label}`);
                }}
                style={{
                  padding: "9px 8px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: 600,
                  border: fontSize === sizeOpt.id ? "2px solid var(--brand-primary)" : "1px solid var(--border-color)",
                  backgroundColor: fontSize === sizeOpt.id ? "var(--bg-subtle)" : "transparent",
                  color: "var(--text-primary)",
                }}
              >
                {sizeOpt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cambio de idioma */}
        <div style={{ marginBottom: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", fontWeight: 600 }}>
            <Globe size={18} color="var(--brand-primary)" />
            <span>{t.languageLabel}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
            {languages.map((item) => (
              <button
                key={item.code}
                type="button"
                aria-pressed={language === item.code}
                onClick={() => {
                  setLanguage(item.code);
                  speakText(item.code === "en" ? "Language changed to English" : "Idioma cambiado a Español");
                }}
                style={{
                  padding: "9px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: 600,
                  border: language === item.code ? "2px solid var(--brand-primary)" : "1px solid var(--border-color)",
                  backgroundColor: language === item.code ? "var(--bg-subtle)" : "transparent",
                  color: "var(--text-primary)",
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsAccessibilityOpen(false)}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "12px",
            border: "none",
            backgroundColor: "var(--brand-primary)",
            color: "#ffffff",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {t.close}
        </button>
      </div>
    </div>
  );
}