import { Home, Search, ClipboardList, User } from "lucide-react";
import { useApp } from "../context/AppContext";

export default function BottomNav() {
  const { screen, setScreen, cartCount, t } = useApp();

  const navItems = [
    { id: "home", label: t.home, icon: Home },
    { id: "search", label: t.search, icon: Search },
    { id: "orders", label: t.orders, icon: ClipboardList },
    { id: "account", label: t.account, icon: User },
  ];

  return (
    <nav
      aria-label="Navegación principal"
      style={{
        position: "sticky",
        bottom: 0,
        backgroundColor: "var(--bg-surface)",
        borderTop: "1px solid var(--border-color)",
        padding: "8px 12px",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
      }}
    >
      {navItems.map((item) => {
        const IconComp = item.icon;
        const active = screen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setScreen(item.id)}
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "3px",
              color: active ? "var(--brand-primary)" : "var(--text-secondary)",
              fontWeight: active ? 700 : 500,
              fontSize: "0.75rem",
              position: "relative",
            }}
          >
            <IconComp size={20} />
            <span>{item.label}</span>
            {item.id === "orders" && cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: "-4px",
                  right: "2px",
                  backgroundColor: "var(--brand-primary)",
                  color: "#fff",
                  borderRadius: "999px",
                  padding: "1px 5px",
                  fontSize: "0.65rem",
                  fontWeight: 700,
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}