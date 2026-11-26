import { useState, type FormEvent } from "react";
import {
  ChevronRight,
  CreditCard,
  LogIn,
  LogOut,
  MapPin,
  RotateCcw,
  Settings,
  Sparkles,
  UserCircle2,
} from "lucide-react";
import { useApp } from "../context/AppContext";

export default function AccountScreen() {
  const {
    address,
    setScreen,
    setIsAccessibilityOpen,
    speakText,
    language,
    user,
    login,
    logout,
    t,
  } = useApp();

  const [paymentMethod, setPaymentMethod] = useState<"card" | "cash">("card");
  const [correo, setCorreo] = useState<string>("alumno@utp.edu.pe");
  const [password, setPassword] = useState<string>("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const togglePayment = () => {
    const next = paymentMethod === "card" ? "cash" : "card";
    setPaymentMethod(next);
    speakText(
      language === "en"
        ? `Payment method: ${next === "card" ? "Visa •••• 4242" : "Cash"}`
        : `Método de pago: ${next === "card" ? "Visa •••• 4242" : "Efectivo"}`
    );
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsSubmitting(true);

    const result = await login(correo.trim(), password);

    setIsSubmitting(false);
    if (!result.ok) {
      setAuthError(
        result.message ||
          (language === "en" ? "Could not sign in" : "No se pudo iniciar sesión")
      );
      return;
    }

    setPassword("");
  };

  const handleLogout = () => {
    logout();
    setScreen("login");
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        padding: "16px",
        gap: "14px",
        overflowX: "hidden",
        boxSizing: "border-box",
      }}
    >
      {/* Cabecera con engranaje de accesibilidad */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <h1 style={{ fontSize: "1.2rem", fontWeight: 800, margin: 0 }}>{t.accountTitle}</h1>
        <button
          type="button"
          aria-label={t.accessibilityTitle}
          onClick={() => setIsAccessibilityOpen(true)}
          style={{
            backgroundColor: "var(--bg-surface)",
            border: "1px solid var(--border-color)",
            borderRadius: "12px",
            padding: "8px",
            color: "var(--brand-primary)",
            cursor: "pointer",
            display: "flex",
            flexShrink: 0,
          }}
        >
          <Settings size={20} />
        </button>
      </div>

      {/* Tarjeta de perfil */}
      <div
        style={{
          padding: "14px",
          borderRadius: "16px",
          border: "1px solid var(--border-color)",
          backgroundColor: "var(--bg-surface)",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          minWidth: 0,
        }}
      >
        <UserCircle2 size={44} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
        <div style={{ minWidth: 0 }}>
          <div style={{ fontWeight: 800, fontSize: "0.98rem", wordBreak: "break-word" }}>
            {user
              ? user.nombre
              : language === "en"
                ? "Guest user"
                : "Invitado"}
          </div>
          <div
            style={{
              fontSize: "0.8rem",
              color: "var(--text-secondary)",
              marginTop: "2px",
              wordBreak: "break-word",
            }}
          >
            {user ? user.correo : address}
          </div>
        </div>
      </div>

      {/* Formulario de inicio de sesión si aún no hay sesión activa */}
      {!user && (
        <form
          onSubmit={handleLoginSubmit}
          style={{
            padding: "14px",
            borderRadius: "16px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <div style={{ fontWeight: 800, fontSize: "0.92rem" }}>
            {language === "en" ? "Sign in to your account" : "Iniciar sesión"}
          </div>

          <input
            type="email"
            required
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            placeholder={language === "en" ? "Email" : "Correo electrónico"}
            style={{
              padding: "10px 12px",
              borderRadius: "10px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-primary, transparent)",
              color: "var(--text-primary)",
              fontSize: "0.86rem",
            }}
          />

          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={language === "en" ? "Password" : "Contraseña"}
            style={{
              padding: "10px 12px",
              borderRadius: "10px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-primary, transparent)",
              color: "var(--text-primary)",
              fontSize: "0.86rem",
            }}
          />

          {authError && (
            <div style={{ fontSize: "0.78rem", color: "#dc2626", fontWeight: 600 }}>
              {authError}
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              padding: "11px 14px",
              borderRadius: "12px",
              border: "none",
              backgroundColor: "var(--brand-primary)",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              fontWeight: 700,
              fontSize: "0.88rem",
              opacity: isSubmitting ? 0.7 : 1,
            }}
          >
            <LogIn size={17} />
            <span>
              {isSubmitting
                ? language === "en"
                  ? "Signing in..."
                  : "Ingresando..."
                : language === "en"
                  ? "Sign in"
                  : "Ingresar"}
            </span>
          </button>
        </form>
      )}

      {/* Opciones de cuenta */}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <button
          type="button"
          onClick={() => setScreen("location")}
          style={{
            padding: "13px 14px",
            borderRadius: "14px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
            <MapPin size={18} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>
                {language === "en" ? "Saved addresses" : "Direcciones guardadas"}
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-secondary)",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {address}
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
        </button>

        <button
          type="button"
          onClick={togglePayment}
          style={{
            padding: "13px 14px",
            borderRadius: "14px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
            <CreditCard size={18} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>
                {language === "en" ? "Payment methods" : "Métodos de pago"}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                {paymentMethod === "card"
                  ? language === "en"
                    ? "Visa •••• 4242 (Tap to switch)"
                    : "Visa •••• 4242 (Toca para cambiar)"
                  : language === "en"
                    ? "Cash on delivery (Tap to switch)"
                    : "Efectivo contra entrega (Toca para cambiar)"}
              </div>
            </div>
          </div>
          <span
            style={{
              fontSize: "0.72rem",
              fontWeight: 700,
              color: "var(--brand-primary)",
              flexShrink: 0,
            }}
          >
            {language === "en" ? "Switch" : "Cambiar"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setScreen("rappi_pro")}
          style={{
            padding: "13px 14px",
            borderRadius: "14px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
            <Sparkles size={18} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>Rappi Pro</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                {language === "en"
                  ? "Free delivery & exclusive perks"
                  : "Envíos gratis y beneficios exclusivos"}
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
        </button>

        <button
          type="button"
          onClick={() => setScreen("onboarding1")}
          style={{
            padding: "13px 14px",
            borderRadius: "14px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
            <RotateCcw size={18} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.88rem" }}>
                {language === "en" ? "Replay onboarding" : "Ver introducción de nuevo"}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)" }}>
                {language === "en" ? "Open welcome screens" : "Abrir pantallas de bienvenida"}
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
        </button>

        {user && (
          <button
            type="button"
            onClick={handleLogout}
            style={{
              marginTop: "4px",
              padding: "12px 14px",
              borderRadius: "14px",
              border: "1px solid #fecaca",
              backgroundColor: "transparent",
              color: "#dc2626",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              cursor: "pointer",
              fontWeight: 700,
              fontSize: "0.88rem",
            }}
          >
            <LogOut size={17} />
            <span>{language === "en" ? "Sign out" : "Cerrar sesión"}</span>
          </button>
        )}
      </div>
    </div>
  );
}