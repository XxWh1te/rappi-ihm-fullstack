import { useEffect, useState } from "react";
import { Minus, Plus, Star, X } from "lucide-react";
import { useApp } from "../context/AppContext";
import type { ProductItem } from "../data/mockData";

interface ProductDetailModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

interface ExtraOption {
  id: string;
  labelEs: string;
  labelEn: string;
  price: number;
}

const EXTRA_OPTIONS: ExtraOption[] = [
  { id: "extra-cheese", labelEs: "Queso extra", labelEn: "Extra cheese", price: 3.5 },
  { id: "sauces", labelEs: "Salsas y dips variados", labelEn: "Assorted sauces & dips", price: 2.0 },
  { id: "crispy-fries", labelEs: "Porción extra de papas", labelEn: "Extra fries portion", price: 5.0 },
];

export default function ProductDetailModal({ product, onClose }: ProductDetailModalProps) {
  const { setCart, speakText, language, t } = useApp();
  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (product) {
      setQuantity(1);
      setSelectedExtras([]);
      setNotes("");
    }
  }, [product]);

  if (!product) return null;

  const title = language === "en" ? product.nameEn : product.nameEs;
  const description = language === "en" ? product.descriptionEn : product.descriptionEs;

  const extrasTotal = selectedExtras.reduce((sum, id) => {
    const found = EXTRA_OPTIONS.find((opt) => opt.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const unitPrice = product.price + extrasTotal;
  const lineTotal = unitPrice * quantity;

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirmAdd = () => {
    const extrasNames = selectedExtras
      .map((id) => {
        const opt = EXTRA_OPTIONS.find((o) => o.id === id);
        return opt ? (language === "en" ? opt.labelEn : opt.labelEs) : "";
      })
      .filter(Boolean);

    const details = [
      extrasNames.length > 0 ? extrasNames.join(", ") : "",
      notes.trim() ? `(${notes.trim()})` : "",
    ]
      .filter(Boolean)
      .join(" ");

    const finalName = details ? `${title} - ${details}` : title;
    const cartItemId = `${product.id}-${[...selectedExtras].sort().join("|")}-${notes.trim().toLowerCase()}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.id === cartItemId);
      if (existing) {
        return prev.map((c) =>
          c.id === cartItemId ? { ...c, quantity: c.quantity + quantity } : c
        );
      }
      return [...prev, { id: cartItemId, name: finalName, price: unitPrice, quantity }];
    });

    speakText(
      language === "en"
        ? `${quantity} ${title} added to cart`
        : `${quantity} ${title} agregado al carrito`
    );
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.55)",
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        zIndex: 60,
        padding: "8px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "374px",
          maxHeight: "82vh",
          overflowY: "auto",
          backgroundColor: "var(--bg-surface)",
          color: "var(--text-primary)",
          borderRadius: "20px",
          padding: "18px",
          border: "1px solid var(--border-color)",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
          boxSizing: "border-box",
        }}
      >
        {/* Cabecera */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: "0.78rem", color: "var(--text-secondary)", fontWeight: 600 }}>
              {product.storeName} · {product.eta}
            </div>
            <h2 style={{ fontSize: "1.1rem", fontWeight: 800, marginTop: "2px", wordBreak: "break-word" }}>
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            style={{
              backgroundColor: "var(--bg-subtle)",
              border: "1px solid var(--border-color)",
              borderRadius: "999px",
              padding: "6px",
              color: "var(--text-primary)",
              cursor: "pointer",
              display: "flex",
              flexShrink: 0,
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Precio y calificación */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: "1.05rem", fontWeight: 800, color: "var(--brand-primary)" }}>
            S/ {product.price.toFixed(2)}
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "0.85rem", fontWeight: 700 }}>
            <Star size={15} color="#f59e0b" fill="#f59e0b" />
            {product.rating}
          </span>
        </div>

        {/* Descripción */}
        <p style={{ fontSize: "0.86rem", color: "var(--text-secondary)", lineHeight: 1.45, margin: 0 }}>
          {description}
        </p>

        {/* Opciones de personalización */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div style={{ fontSize: "0.88rem", fontWeight: 700 }}>
            {language === "en" ? "Customize your order" : "Personaliza tu pedido"}
          </div>

          {EXTRA_OPTIONS.map((extra) => {
            const checked = selectedExtras.includes(extra.id);
            return (
              <button
                key={extra.id}
                type="button"
                aria-pressed={checked}
                onClick={() => toggleExtra(extra.id)}
                style={{
                  padding: "10px 12px",
                  borderRadius: "12px",
                  border: checked ? "2px solid var(--brand-primary)" : "1px solid var(--border-color)",
                  backgroundColor: checked ? "var(--bg-subtle)" : "transparent",
                  color: "var(--text-primary)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                  fontSize: "0.85rem",
                  fontWeight: checked ? 700 : 500,
                  textAlign: "left",
                }}
              >
                <span>{language === "en" ? extra.labelEn : extra.labelEs}</span>
                <span style={{ color: "var(--brand-primary)", fontWeight: 700, flexShrink: 0 }}>
                  + S/ {extra.price.toFixed(2)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Notas especiales */}
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <label style={{ fontSize: "0.85rem", fontWeight: 700 }}>
            {language === "en" ? "Special instructions" : "Instrucciones especiales"}
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              language === "en"
                ? "E.g. no onions, extra napkin..."
                : "Ej. sin cebolla, servilletas extra..."
            }
            style={{
              padding: "10px 12px",
              borderRadius: "10px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-app)",
              color: "var(--text-primary)",
              fontSize: "0.85rem",
              width: "100%",
              boxSizing: "border-box",
            }}
          />
        </div>

        {/* Cantidad y botón agregar */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "4px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              padding: "6px 10px",
              flexShrink: 0,
            }}
          >
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--text-primary)",
                cursor: "pointer",
                display: "flex",
                padding: "2px",
              }}
            >
              <Minus size={16} />
            </button>
            <span style={{ fontWeight: 800, fontSize: "0.95rem" }}>{quantity}</span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--text-primary)",
                cursor: "pointer",
                display: "flex",
                padding: "2px",
              }}
            >
              <Plus size={16} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleConfirmAdd}
            style={{
              flex: 1,
              padding: "12px 14px",
              borderRadius: "12px",
              border: "none",
              backgroundColor: "var(--brand-primary)",
              color: "#ffffff",
              fontWeight: 700,
              fontSize: "0.88rem",
              cursor: "pointer",
            }}
          >
            {t.addToCart} · S/ {lineTotal.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}