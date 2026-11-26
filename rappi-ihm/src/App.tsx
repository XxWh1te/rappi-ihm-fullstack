import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  BatteryCharging,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  Search,
  SignalHigh,
  Sparkles,
  Trash2,
  Wifi,
} from "lucide-react";
import { AppProvider, useApp } from "./context/AppContext";
import { PRODUCTS, SAVED_ADDRESSES } from "./data/mockData";
import HomeScreen from "./screens/HomeScreen";
import AccountScreen from "./screens/AccountScreen";
import BottomNav from "./components/BottomNav";
import AccessibilityModal from "./components/AccessibilityModal";

function PhoneStatusBar({ darkText = true }: { darkText?: boolean }) {
  const color = darkText ? "#18181b" : "#ffffff";
  return (
    <div
      style={{
        height: "28px",
        padding: "0 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontSize: "0.72rem",
        fontWeight: 700,
        color,
        userSelect: "none",
      }}
    >
      <span>12:30</span>
      <div
        style={{
          width: "68px",
          height: "14px",
          borderRadius: "999px",
          backgroundColor: "#09090b",
        }}
      />
      <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <SignalHigh size={13} />
        <Wifi size={13} />
        <BatteryCharging size={14} />
      </div>
    </div>
  );
}

function AndroidSystemBar() {
  return (
    <div
      style={{
        height: "26px",
        backgroundColor: "#e4e4e7",
        borderTop: "1px solid #d4d4d8",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-around",
        padding: "0 48px",
        userSelect: "none",
      }}
    >
      <span
        style={{
          width: 0,
          height: 0,
          borderTop: "5px solid transparent",
          borderBottom: "5px solid transparent",
          borderRight: "8px solid #52525b",
        }}
      />
      <span
        style={{
          width: "10px",
          height: "10px",
          borderRadius: "999px",
          border: "2px solid #52525b",
        }}
      />
      <span
        style={{
          width: "9px",
          height: "9px",
          borderRadius: "2px",
          border: "2px solid #52525b",
        }}
      />
    </div>
  );
}

function SplashView({ onStopAuto }: { onStopAuto: () => void }) {
  const { setScreen, language } = useApp();

  return (
    <div
      style={{
        flex: 1,
        backgroundColor: "var(--brand-primary)",
        color: "#ffffff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "24px 24px 32px",
        textAlign: "center",
        animation: "fadeInSlide 0.45s ease-out",
      }}
    >
      <div style={{ fontSize: "0.75rem", opacity: 0.9, letterSpacing: "0.4px" }}>
        {language === "en" ? "Starting..." : "Iniciando..."}
      </div>

      <div style={{ animation: "pulseLogo 1.4s ease-in-out infinite" }}>
        <div style={{ fontSize: "2.5rem", fontWeight: 900, letterSpacing: "-0.6px", lineHeight: 1 }}>
          Rappi
        </div>
        <div
          style={{
            width: "44px",
            height: "16px",
            borderBottom: "4px solid #ffffff",
            borderRadius: "0 0 999px 999px",
            margin: "6px auto 0",
          }}
        />
      </div>

      <button
        type="button"
        onClick={() => {
          onStopAuto();
          setScreen("home");
        }}
        style={{
          padding: "8px 14px",
          borderRadius: "999px",
          border: "1px solid rgba(255,255,255,0.45)",
          background: "rgba(255,255,255,0.14)",
          color: "#ffffff",
          fontSize: "0.8rem",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        {language === "en" ? "Skip intro" : "Saltar introducción"}
      </button>
    </div>
  );
}

function OnboardingView({
  step,
  onStopAuto,
}: {
  step: 1 | 2 | 3;
  onStopAuto: () => void;
}) {
  const { setScreen, language } = useApp();

  const slides = {
    1: {
      badge: "🚚",
      titleEs: "Bajo demanda y en tiempo real ubicación",
      titleEn: "On-demand and real-time location",
      descEs: "Recógela en tu ubicación en la fecha y hora que prefieras.",
      descEn: "Pick it up at your location on the date and time you prefer.",
      next: "onboarding2",
    },
    2: {
      badge: "📦",
      titleEs: "Cualquier cosa, en cualquier momento, en cualquier lugar",
      titleEn: "Anything, anytime, anywhere",
      descEs: "Ya sea un paquete, un cheque o un documento importante, nosotros nos encargamos del envío.",
      descEn: "Whether a package, check, or important document, we handle the delivery.",
      next: "onboarding3",
    },
    3: {
      badge: "🛵",
      titleEs: "Realiza un seguimiento en tiempo real de tus envíos",
      titleEn: "Track your deliveries in real time",
      descEs: "Consulta la ubicación de tu repartidor en tiempo real en el mapa el día de la entrega.",
      descEn: "Check your courier's live location on the map on delivery day.",
      next: "login",
    },
  }[step];

  return (
    <div
      key={`ob-${step}`}
      style={{
        flex: 1,
        padding: "18px 22px 24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: "var(--bg-surface)",
        animation: "fadeInSlide 0.4s ease-out",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontWeight: 900, fontSize: "1.25rem", color: "var(--brand-primary)", lineHeight: 1 }}>
            Rappi
          </div>
          <div
            style={{
              width: "22px",
              height: "7px",
              borderBottom: "2.5px solid var(--brand-primary)",
              borderRadius: "0 0 999px 999px",
              marginTop: "2px",
            }}
          />
        </div>
        <button
          type="button"
          onClick={() => {
            onStopAuto();
            setScreen("login");
          }}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--text-secondary)",
            fontWeight: 600,
            fontSize: "0.85rem",
            cursor: "pointer",
          }}
        >
          {language === "en" ? "Skip" : "Saltar"}
        </button>
      </div>

      <div
        style={{
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "14px",
        }}
      >
        <div
          style={{
            width: "128px",
            height: "128px",
            borderRadius: "999px",
            backgroundColor: "var(--bg-subtle)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "3.4rem",
          }}
        >
          {slides.badge}
        </div>
        <h1 style={{ fontSize: "1.2rem", fontWeight: 800, maxWidth: "290px" }}>
          {language === "en" ? slides.titleEn : slides.titleEs}
        </h1>
        <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", maxWidth: "295px" }}>
          {language === "en" ? slides.descEn : slides.descEs}
        </p>

        <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
          {[1, 2, 3].map((dot) => (
            <button
              key={dot}
              type="button"
              aria-label={`Paso ${dot}`}
              onClick={() => {
                onStopAuto();
                setScreen(`onboarding${dot}`);
              }}
              style={{
                width: dot === step ? "22px" : "8px",
                height: "8px",
                borderRadius: "999px",
                border: "none",
                padding: 0,
                cursor: "pointer",
                backgroundColor: dot === step ? "var(--brand-primary)" : "var(--border-color)",
                transition: "all 0.25s ease",
              }}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          onStopAuto();
          setScreen(slides.next);
        }}
        style={{
          width: "100%",
          padding: "13px",
          borderRadius: "10px",
          border: "none",
          backgroundColor: "var(--brand-primary)",
          color: "#ffffff",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        {step === 3
          ? language === "en"
            ? "Let's start >"
            : "Comencemos >"
          : language === "en"
            ? "Next >"
            : "Siguiente >"}
      </button>
    </div>
  );
}

function LoginView() {
  const { setScreen, language, login } = useApp();
  const [user, setUser] = useState("alumno@utp.edu.pe");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setErrorMsg(null);
    setLoading(true);
    const result = await login(user.trim(), password);
    setLoading(false);

    if (!result.ok) {
      setErrorMsg(
        result.message ||
          (language === "en" ? "Invalid credentials" : "Credenciales incorrectas")
      );
      return;
    }

    setScreen("rappi_pro");
  };

  return (
    <div style={{ padding: "24px 22px", display: "flex", flexDirection: "column", gap: "18px" }}>
      <div style={{ textAlign: "center", marginTop: "6px" }}>
        <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "var(--brand-primary)" }}>Rappi</div>
        <h1 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "14px", textAlign: "left" }}>
          {language === "en" ? "Sign in" : "Acceso"}
        </h1>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="email"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder={language === "en" ? "Email" : "Correo electrónico"}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
          }}
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={language === "en" ? "Password" : "Contraseña"}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
          }}
        />
        {errorMsg && (
          <div style={{ fontSize: "0.8rem", color: "#dc2626", fontWeight: 600 }}>
            {errorMsg}
          </div>
        )}
      </div>

      <button
        type="button"
        disabled={loading}
        onClick={handleSubmit}
        style={{
          padding: "13px",
          borderRadius: "10px",
          border: "none",
          backgroundColor: "var(--brand-primary)",
          color: "#ffffff",
          fontWeight: 700,
          cursor: loading ? "not-allowed" : "pointer",
          opacity: loading ? 0.7 : 1,
        }}
      >
        {loading
          ? language === "en"
            ? "Signing in..."
            : "Accediendo..."
          : language === "en"
            ? "Sign in"
            : "Acceder"}
      </button>

      <div style={{ textAlign: "center", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
        {language === "en" ? "Don't have an account? " : "¿No tienes una cuenta? "}
        <button
          type="button"
          onClick={() => setScreen("register")}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--brand-primary)",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {language === "en" ? "Create an account" : "Crear una cuenta"}
        </button>
      </div>
    </div>
  );
}

function RegisterView() {
  const { setScreen, language } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div style={{ padding: "24px 22px", display: "flex", flexDirection: "column", gap: "16px" }}>
      <div style={{ textAlign: "center", marginTop: "4px" }}>
        <div style={{ fontWeight: 900, fontSize: "1.5rem", color: "var(--brand-primary)" }}>Rappi</div>
        <h1 style={{ fontSize: "1.15rem", fontWeight: 700, marginTop: "12px", textAlign: "left" }}>
          {language === "en" ? "Sign up" : "Inscribirse"}
        </h1>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={language === "en" ? "Username" : "Nombre de Usuario"}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
          }}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
          }}
        />
        <input
          type="password"
          placeholder={language === "en" ? "Password" : "Contraseña"}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
          }}
        />
        <input
          type="tel"
          placeholder={language === "en" ? "Phone number" : "Número de teléfono"}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
          }}
        />
      </div>

      <button
        type="button"
        onClick={() => setScreen("rappi_pro")}
        style={{
          padding: "13px",
          borderRadius: "10px",
          border: "none",
          backgroundColor: "var(--brand-primary)",
          color: "#ffffff",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        {language === "en" ? "Register" : "Registrar"}
      </button>

      <div style={{ textAlign: "center", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
        {language === "en" ? "Already have an account? " : "¿Ya tienes una cuenta? "}
        <button
          type="button"
          onClick={() => setScreen("login")}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--brand-primary)",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {language === "en" ? "Sign in" : "Acceso"}
        </button>
      </div>
    </div>
  );
}

function RappiProView() {
  const { goToHomeFromIntro, language } = useApp();

  const benefits =
    language === "en"
      ? [
          "Save on every order with unlimited free deliveries.",
          "Search only Rappi Pro across thousands of restaurants and stores.",
          "Enjoy exclusive discounts and priority support.",
        ]
      : [
          "Ahorra en cada pedido con envíos gratis ilimitados.",
          "Busca solo Rappi Pro en miles de restaurantes y tiendas.",
          "Disfruta de descuentos exclusivos y soporte prioritario.",
        ];

  return (
    <div style={{ padding: "22px", display: "flex", flexDirection: "column", gap: "18px" }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontWeight: 900, fontSize: "1.4rem", color: "var(--brand-primary)" }}>Rappi Pro</div>
        <h1 style={{ fontSize: "1.08rem", fontWeight: 800, marginTop: "8px" }}>
          {language === "en"
            ? "The best of your neighborhood, delivered for less"
            : "Lo mejor de tu barrio, entregado por menos"}
        </h1>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {benefits.map((b) => (
          <div
            key={b}
            style={{
              padding: "12px",
              borderRadius: "12px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-surface)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              fontSize: "0.85rem",
            }}
          >
            <Sparkles size={18} color="var(--brand-primary)" />
            <span>{b}</span>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "6px" }}>
        <button
          type="button"
          onClick={goToHomeFromIntro}
          style={{
            padding: "13px",
            borderRadius: "10px",
            border: "none",
            backgroundColor: "var(--brand-primary)",
            color: "#ffffff",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {language === "en" ? "Try Rappi Pro free for 1 month" : "Prueba Rappi Pro gratis durante 1 mes"}
        </button>
        <button
          type="button"
          onClick={goToHomeFromIntro}
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "1px solid var(--brand-primary)",
            backgroundColor: "transparent",
            color: "var(--brand-primary)",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {language === "en" ? "Continue without subscription" : "Continuar sin suscripción"}
        </button>
      </div>
    </div>
  );
}

function LocationView() {
  const { address, setAddress, setScreen, speakText, t } = useApp();
  const [customAddress, setCustomAddress] = useState(address);

  const handleSave = (selected: string) => {
    setAddress(selected);
    speakText(`${t.deliverTo}: ${selected}`);
    setScreen("home");
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <header
        style={{
          backgroundColor: "var(--brand-primary)",
          color: "#fff",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button
          type="button"
          onClick={() => setScreen("home")}
          style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", display: "flex" }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ fontSize: "1.05rem", fontWeight: 700 }}>{t.locationTitle}</h1>
      </header>

      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "14px" }}>
        <input
          type="text"
          value={customAddress}
          onChange={(e) => setCustomAddress(e.target.value)}
          placeholder={t.locationTitle}
          style={{
            padding: "12px",
            borderRadius: "12px",
            border: "1px solid var(--border-color)",
            backgroundColor: "var(--bg-surface)",
            color: "var(--text-primary)",
            fontSize: "0.9rem",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {SAVED_ADDRESSES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setCustomAddress(item);
                handleSave(item);
              }}
              style={{
                padding: "12px",
                borderRadius: "12px",
                border: address === item ? "2px solid var(--brand-primary)" : "1px solid var(--border-color)",
                backgroundColor: "var(--bg-surface)",
                color: "var(--text-primary)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                textAlign: "left",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              <MapPin size={16} color="var(--brand-primary)" />
              <span>{item}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => handleSave(customAddress.trim() || address)}
          style={{
            padding: "12px",
            borderRadius: "12px",
            border: "none",
            backgroundColor: "var(--brand-primary)",
            color: "#fff",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          {t.saveAddress}
        </button>
      </div>
    </div>
  );
}

function SearchView() {
  const { searchQuery, setSearchQuery, setCart, setScreen, speakText, language, t } = useApp();

  const matches = PRODUCTS.filter((p) => {
    const name = language === "en" ? p.nameEn : p.nameEs;
    return (
      name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.storeName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const addProduct = (item: (typeof PRODUCTS)[number]) => {
    const label = language === "en" ? item.nameEn : item.nameEs;
    setCart((prev) => {
      const found = prev.find((c) => c.id === item.id);
      if (found) {
        return prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [...prev, { id: item.id, name: label, price: item.price, quantity: 1 }];
    });
    speakText(language === "en" ? `${label} added` : `${label} agregado`);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <header
        style={{
          backgroundColor: "var(--brand-primary)",
          color: "#fff",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button
          type="button"
          onClick={() => setScreen("home")}
          style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", display: "flex" }}
        >
          <ArrowLeft size={20} />
        </button>
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "var(--bg-surface)",
            padding: "8px 12px",
            borderRadius: "12px",
          }}
        >
          <Search size={16} color="var(--text-secondary)" />
          <input
            type="text"
            autoFocus
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            style={{
              width: "100%",
              border: "none",
              outline: "none",
              background: "transparent",
              color: "var(--text-primary)",
              fontSize: "0.9rem",
            }}
          />
        </div>
      </header>

      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <div style={{ fontSize: "0.85rem", fontWeight: 700, color: "var(--text-secondary)" }}>
          {t.recentSearches}
        </div>
        {matches.map((item) => (
          <div
            key={item.id}
            style={{
              padding: "12px",
              borderRadius: "12px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-surface)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: "0.92rem" }}>
                {language === "en" ? item.nameEn : item.nameEs}
              </div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                {item.storeName} · S/ {item.price.toFixed(2)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => addProduct(item)}
              style={{
                padding: "8px 12px",
                borderRadius: "10px",
                border: "none",
                backgroundColor: "var(--brand-primary)",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              +
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersView() {
  const { cart, setCart, setScreen, speakText, language, address, user, t } = useApp();
  const [confirmed, setConfirmed] = useState(false);
  const [savingOrder, setSavingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = cart.length > 0 ? 3.5 : 0;
  const total = subtotal + deliveryFee;

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleCheckout = async () => {
    if (cart.length === 0 || savingOrder) return;
    setOrderError(null);
    setSavingOrder(true);

    const resumenItems = cart
      .map((item) => `${item.quantity}x ${item.name} (S/ ${(item.price * item.quantity).toFixed(2)})`)
      .join(", ");

    try {
      const response = await fetch("http://localhost:8080/api/pedidos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usuarioId: user?.id ?? null,
          usuarioCorreo: user?.correo ?? null,
          direccion: address,
          resumenItems,
          subtotal,
          envio: deliveryFee,
          total,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data.message ||
            (language === "en" ? "Could not save order" : "No se pudo guardar el pedido")
        );
      }

      setCart([]);
      setConfirmed(true);
      speakText(t.orderConfirmed);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : language === "en"
            ? "Connection error while saving order"
            : "Error de conexión al guardar el pedido";
      setOrderError(msg);
      speakText(msg);
    } finally {
      setSavingOrder(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <header
        style={{
          backgroundColor: "var(--brand-primary)",
          color: "#fff",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button
          type="button"
          onClick={() => setScreen("home")}
          style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", display: "flex" }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ fontSize: "1.05rem", fontWeight: 700 }}>{t.cartTitle}</h1>
      </header>

      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "14px" }}>
        {confirmed ? (
          <div
            style={{
              padding: "24px 16px",
              borderRadius: "16px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-surface)",
              textAlign: "center",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <CheckCircle2 size={44} color="var(--brand-primary)" />
            <div style={{ fontWeight: 700, fontSize: "1.05rem" }}>{t.orderConfirmed}</div>
            <button
              type="button"
              onClick={() => {
                setConfirmed(false);
                setScreen("home");
              }}
              style={{
                padding: "10px 18px",
                borderRadius: "10px",
                border: "none",
                backgroundColor: "var(--brand-primary)",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {t.backHome}
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div
            style={{
              padding: "24px 16px",
              borderRadius: "14px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-surface)",
              textAlign: "center",
              color: "var(--text-secondary)",
            }}
          >
            <p style={{ marginBottom: "14px" }}>{t.emptyCart}</p>
            <button
              type="button"
              onClick={() => setScreen("home")}
              style={{
                padding: "10px 16px",
                borderRadius: "10px",
                border: "none",
                backgroundColor: "var(--brand-primary)",
                color: "#fff",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {t.backHome}
            </button>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  padding: "12px",
                  borderRadius: "12px",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-surface)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, wordBreak: "break-word" }}>{item.name}</div>
                  <div style={{ fontSize: "0.82rem", color: "var(--brand-primary)", fontWeight: 700 }}>
                    S/ {(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, -1)}
                    style={{
                      padding: "6px",
                      borderRadius: "8px",
                      border: "1px solid var(--border-color)",
                      background: "transparent",
                      color: "var(--text-primary)",
                      cursor: "pointer",
                      display: "flex",
                    }}
                  >
                    {item.quantity === 1 ? <Trash2 size={14} /> : <Minus size={14} />}
                  </button>
                  <span style={{ fontWeight: 700 }}>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQty(item.id, 1)}
                    style={{
                      padding: "6px",
                      borderRadius: "8px",
                      border: "none",
                      backgroundColor: "var(--brand-primary)",
                      color: "#fff",
                      cursor: "pointer",
                      display: "flex",
                    }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))}

            <div
              style={{
                padding: "14px",
                borderRadius: "12px",
                border: "1px solid var(--border-color)",
                backgroundColor: "var(--bg-surface)",
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                fontSize: "0.9rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>{t.subtotal}</span>
                <span>S/ {subtotal.toFixed(2)}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "var(--text-secondary)" }}>{t.delivery}</span>
                <span>S/ {deliveryFee.toFixed(2)}</span>
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontWeight: 800,
                  borderTop: "1px solid var(--border-color)",
                  paddingTop: "8px",
                  marginTop: "4px",
                }}
              >
                <span>{t.total}</span>
                <span style={{ color: "var(--brand-primary)" }}>S/ {total.toFixed(2)}</span>
              </div>
            </div>

            {orderError && (
              <div style={{ fontSize: "0.8rem", color: "#dc2626", fontWeight: 600 }}>
                {orderError}
              </div>
            )}

            <button
              type="button"
              disabled={savingOrder}
              onClick={handleCheckout}
              style={{
                padding: "13px",
                borderRadius: "12px",
                border: "none",
                backgroundColor: "var(--brand-primary)",
                color: "#fff",
                fontWeight: 700,
                cursor: savingOrder ? "not-allowed" : "pointer",
                opacity: savingOrder ? 0.7 : 1,
              }}
            >
              {savingOrder
                ? language === "en"
                  ? "Processing payment..."
                  : "Procesando pago..."
                : `${t.checkout} (${language === "en" ? "Pay" : "Pagar"} S/ ${total.toFixed(2)})`}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
function NotificationsView() {
  const { setScreen, language } = useApp();
  const items =
    language === "en"
      ? [
          "Your breakfast order is on the way · 5 min ago",
          "You have a S/ 10 coupon for your next order · 2h ago",
        ]
      : [
          "Tu pedido está en camino · Hace 5 min",
          "Tienes un cupón de S/ 10 para tu próxima compra · Hace 2 h",
        ];

  return (
    <div style={{ display: "flex", flexDirection: "column" }}>
      <header
        style={{
          backgroundColor: "var(--brand-primary)",
          color: "#fff",
          padding: "16px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button
          type="button"
          onClick={() => setScreen("home")}
          style={{ background: "transparent", border: "none", color: "#fff", cursor: "pointer", display: "flex" }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 style={{ fontSize: "1.05rem", fontWeight: 700 }}>
          {language === "en" ? "Notifications" : "Notificaciones"}
        </h1>
      </header>
      <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {items.map((msg) => (
          <div
            key={msg}
            style={{
              padding: "12px 14px",
              borderRadius: "12px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-surface)",
              fontSize: "0.88rem",
            }}
          >
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
}

function AppShell() {
  const { screen, setScreen, speakText, voiceEnabled, language } = useApp();
  const [autoIntroActive, setAutoIntroActive] = useState(true);
  const prevScreenRef = useRef<string>(screen);

  useEffect(() => {
    if (!autoIntroActive) return;

    let timer: number | undefined;
    if (screen === "splash") {
      timer = window.setTimeout(() => setScreen("onboarding1"), 1300);
    } else if (screen === "onboarding1") {
      timer = window.setTimeout(() => setScreen("onboarding2"), 2000);
    } else if (screen === "onboarding2") {
      timer = window.setTimeout(() => setScreen("onboarding3"), 2000);
    } else if (screen === "onboarding3") {
      setAutoIntroActive(false);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [screen, autoIntroActive, setScreen]);

  useEffect(() => {
    if (prevScreenRef.current === screen) return;
    prevScreenRef.current = screen;

    if (!voiceEnabled) return;

    const screenNamesEs: Record<string, string> = {
      splash: "Pantalla de inicio",
      onboarding1: "Introducción 1 de 3",
      onboarding2: "Introducción 2 de 3",
      onboarding3: "Introducción 3 de 3",
      login: "Iniciar sesión",
      register: "Registrarse",
      rappi_pro: "Rappi Pro",
      home: "Inicio",
      location: "Ubicación de entrega",
      search: "Buscar productos",
      orders: "Pedidos y carrito",
      notifications: "Notificaciones",
      account: "Mi cuenta",
    };

    const screenNamesEn: Record<string, string> = {
      splash: "Splash screen",
      onboarding1: "Onboarding 1 of 3",
      onboarding2: "Onboarding 2 of 3",
      onboarding3: "Onboarding 3 of 3",
      login: "Sign in",
      register: "Sign up",
      rappi_pro: "Rappi Pro",
      home: "Home",
      location: "Delivery location",
      search: "Search products",
      orders: "Orders and cart",
      notifications: "Notifications",
      account: "My account",
    };

    const label =
      (language === "en" ? screenNamesEn[screen] : screenNamesEs[screen]) || screen;
    speakText(label);
  }, [screen, voiceEnabled, language, speakText]);

  const stopAuto = () => setAutoIntroActive(false);

  const isIntroFlow =
    screen === "splash" ||
    screen === "onboarding1" ||
    screen === "onboarding2" ||
    screen === "onboarding3" ||
    screen === "login" ||
    screen === "register" ||
    screen === "rappi_pro";

  const showAndroidBar =
    screen === "onboarding1" ||
    screen === "onboarding2" ||
    screen === "onboarding3" ||
    screen === "login" ||
    screen === "register" ||
    screen === "rappi_pro";

  return (
    <div className="rappi-stage">
      <style>{`
        @keyframes fadeInSlide {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseLogo {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .rappi-stage {
          min-height: 100dvh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 16px;
          background-color: #27272a;
        }
        .rappi-bezel {
          width: 100%;
          max-width: 390px;
          background-color: #18181b;
          padding: 10px;
          border-radius: 42px;
          box-shadow: 0 22px 50px rgba(0, 0, 0, 0.45);
          border: 2px solid #3f3f46;
        }
        .rappi-screen {
          height: clamp(560px, 90dvh, 760px);
          background-color: var(--bg-app);
          border-radius: 32px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }
        @media (max-width: 480px) {
          .rappi-stage {
            padding: 0;
            align-items: stretch;
          }
          .rappi-bezel {
            max-width: 100%;
            padding: 0;
            border-radius: 0;
            border: none;
            box-shadow: none;
            display: flex;
            flex: 1;
          }
          .rappi-screen {
            width: 100%;
            height: 100dvh;
            border-radius: 0;
          }
        }
      `}</style>

      <div className="rappi-bezel">
        <div className="rappi-screen">
          <PhoneStatusBar darkText={screen !== "splash"} />

          <main
            style={{
              flex: 1,
              overflowY: "auto",
              overflowX: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {screen === "splash" && <SplashView onStopAuto={stopAuto} />}
            {screen === "onboarding1" && <OnboardingView step={1} onStopAuto={stopAuto} />}
            {screen === "onboarding2" && <OnboardingView step={2} onStopAuto={stopAuto} />}
            {screen === "onboarding3" && <OnboardingView step={3} onStopAuto={stopAuto} />}
            {screen === "login" && <LoginView />}
            {screen === "register" && <RegisterView />}
            {screen === "rappi_pro" && <RappiProView />}
            {screen === "home" && <HomeScreen />}
            {screen === "location" && <LocationView />}
            {screen === "search" && <SearchView />}
            {screen === "orders" && <OrdersView />}
            {screen === "notifications" && <NotificationsView />}
            {screen === "account" && <AccountScreen />}
          </main>

          {showAndroidBar && <AndroidSystemBar />}
          {!isIntroFlow && <BottomNav />}
          <AccessibilityModal />
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}