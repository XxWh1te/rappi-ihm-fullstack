import { useEffect, useState } from "react";
import { Bell, MapPin, Plus, Search, Star } from "lucide-react";
import { CATEGORIES, PRODUCTS, type ProductItem } from "../data/mockData";
import { useApp } from "../context/AppContext";
import ProductDetailModal from "../components/ProductDetailModal";

const API_BASE_URL = "http://localhost:8080/api";

interface CategoryItem {
  id: number | string;
  badge: string;
  nameEs: string;
  nameEn: string;
  tagEs: string;
  tagEn: string;
}

function normalizeCategory(raw: any): CategoryItem {
  return {
    id: raw.id,
    badge: raw.badge ?? "🍽️",
    nameEs: raw.nombreEs ?? raw.nameEs ?? "",
    nameEn: raw.nombreEn ?? raw.nameEn ?? "",
    tagEs: raw.tagEs ?? "",
    tagEn: raw.tagEn ?? "",
  };
}

function normalizeProduct(raw: any): ProductItem {
  const categoryId =
    raw.category ??
    raw.categoria?.id ??
    raw.categoriaId ??
    raw.categoria_id ??
    "";

  const nameEs = String(raw.nombreEs ?? raw.nameEs ?? "");
  const nameEn = String(raw.nombreEn ?? raw.nameEn ?? "");

  return {
    id: String(raw.id ?? ""),
    category: String(categoryId),
    nameEs,
    nameEn,
    storeName: String(raw.tienda ?? raw.storeName ?? ""),
    price: Number(raw.precio ?? raw.price ?? 0),
    rating: String(raw.calificacion ?? raw.rating ?? "0"),
    eta: String(raw.tiempoEntrega ?? raw.eta ?? ""),
    descriptionEs: String(raw.descripcionEs ?? raw.descriptionEs ?? nameEs),
    descriptionEn: String(raw.descripcionEn ?? raw.descriptionEn ?? nameEn),
    tagEs: String(raw.tagEs ?? ""),
    tagEn: String(raw.tagEn ?? ""),
  };
}

export default function HomeScreen() {
  const {
    address,
    searchQuery,
    selectedCategory,
    setSelectedCategory,
    setScreen,
    speakText,
    language,
    t,
  } = useApp();

  const [categories, setCategories] = useState<CategoryItem[]>(CATEGORIES);
  const [products, setProducts] = useState<ProductItem[]>(PRODUCTS);
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    let active = true;

    async function loadCatalog() {
      try {
        const [catRes, prodRes] = await Promise.all([
          fetch(`${API_BASE_URL}/categorias`),
          fetch(`${API_BASE_URL}/productos`),
        ]);

        if (!catRes.ok || !prodRes.ok) {
          throw new Error("Error al consultar la API");
        }

        const [catData, prodData] = await Promise.all([
          catRes.json(),
          prodRes.json(),
        ]);

        if (!active) return;

        if (Array.isArray(catData) && catData.length > 0) {
          setCategories(catData.map(normalizeCategory));
        }
        if (Array.isArray(prodData) && prodData.length > 0) {
          setProducts(prodData.map(normalizeProduct));
        }
      } catch (err) {
        console.warn("No se pudo conectar con la API, usando datos locales:", err);
      }
    }

    loadCatalog();

    return () => {
      active = false;
    };
  }, []);

  const filteredProducts = selectedCategory
    ? products.filter((p) => String(p.category) === String(selectedCategory))
    : products;

  const openProductDetail = (prod: ProductItem) => {
    setActiveProduct(prod);
    const prodName = language === "en" ? prod.nameEn : prod.nameEs;
    speakText(
      language === "en"
        ? `${prodName}, ${prod.price.toFixed(2)} soles`
        : `${prodName}, ${prod.price.toFixed(2)} soles`
    );
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
        boxSizing: "border-box",
      }}
    >
      <header
        style={{
          backgroundColor: "var(--brand-primary)",
          color: "#ffffff",
          padding: "14px",
          borderBottomLeftRadius: "20px",
          borderBottomRightRadius: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <button
            type="button"
            onClick={() => setScreen("location")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "transparent",
              border: "none",
              color: "#ffffff",
              cursor: "pointer",
              textAlign: "left",
              minWidth: 0,
              flex: 1,
              padding: 0,
            }}
          >
            <MapPin size={18} style={{ flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: "0.72rem", opacity: 0.9 }}>{t.deliverTo}</div>
              <div
                style={{
                  fontSize: "0.88rem",
                  fontWeight: 700,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {address} ▾
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setScreen("notifications")}
            aria-label="Notificaciones"
            style={{
              backgroundColor: "rgba(255,255,255,0.2)",
              border: "none",
              borderRadius: "999px",
              padding: "8px",
              color: "#ffffff",
              cursor: "pointer",
              display: "flex",
              flexShrink: 0,
            }}
          >
            <Bell size={18} />
          </button>
        </div>

        <div
          onClick={() => setScreen("search")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "10px 12px",
            borderRadius: "12px",
            backgroundColor: "var(--bg-surface)",
            cursor: "pointer",
            minWidth: 0,
          }}
        >
          <Search size={18} color="var(--text-secondary)" style={{ flexShrink: 0 }} />
          <input
            type="text"
            readOnly
            value={searchQuery}
            placeholder={t.searchPlaceholder}
            style={{
              width: "100%",
              minWidth: 0,
              border: "none",
              outline: "none",
              background: "transparent",
              color: "var(--text-primary)",
              fontSize: "0.86rem",
              cursor: "pointer",
            }}
          />
        </div>
      </header>

      <div
        style={{
          padding: "14px",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          boxSizing: "border-box",
          minWidth: 0,
        }}
      >
        <section style={{ minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "8px",
              marginBottom: "10px",
            }}
          >
            <h2 style={{ fontSize: "1rem", fontWeight: 700, margin: 0 }}>{t.categoriesTitle}</h2>
            {selectedCategory && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(null);
                  speakText(language === "en" ? "Showing all categories" : "Mostrando todas las categorías");
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--brand-primary)",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                {language === "en" ? "Show all" : "Ver todo"}
              </button>
            )}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
              gap: "10px",
            }}
          >
            {categories.map((cat) => {
              const active = String(selectedCategory) === String(cat.id);
              const catName = language === "en" ? cat.nameEn : cat.nameEs;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    const nextCategory = active ? null : String(cat.id);
                    setSelectedCategory(nextCategory);
                    if (nextCategory) {
                      speakText(catName);
                    }
                  }}
                  style={{
                    padding: "11px 10px",
                    borderRadius: "14px",
                    border: active ? "2px solid var(--brand-primary)" : "1px solid var(--border-color)",
                    backgroundColor: active ? "var(--bg-subtle)" : "var(--bg-surface)",
                    color: "var(--text-primary)",
                    textAlign: "left",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "6px",
                    minWidth: 0,
                    boxSizing: "border-box",
                  }}
                >
                  <span style={{ fontSize: "1.35rem", lineHeight: 1 }}>{cat.badge}</span>
                  <div style={{ width: "100%", minWidth: 0 }}>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: "0.82rem",
                        lineHeight: 1.25,
                      }}
                    >
                      {catName}
                    </div>
                    <div
                      style={{
                        fontSize: "0.72rem",
                        color: "var(--text-secondary)",
                        marginTop: "2px",
                        lineHeight: 1.25,
                      }}
                    >
                      {language === "en" ? cat.tagEn : cat.tagEs}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section style={{ minWidth: 0 }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 700, margin: "0 0 10px 0" }}>
            {t.featuredTitle}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                onClick={() => openProductDetail(prod)}
                style={{
                  padding: "12px",
                  borderRadius: "14px",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "var(--bg-surface)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "10px",
                  cursor: "pointer",
                  minWidth: 0,
                  boxSizing: "border-box",
                }}
              >
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: "999px",
                      backgroundColor: "var(--bg-subtle)",
                      color: "var(--brand-primary)",
                      marginBottom: "6px",
                    }}
                  >
                    {language === "en" ? prod.tagEn : prod.tagEs}
                  </span>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      wordBreak: "break-word",
                    }}
                  >
                    {language === "en" ? prod.nameEn : prod.nameEs}
                  </div>
                  <div
                    style={{
                      fontSize: "0.76rem",
                      color: "var(--text-secondary)",
                      marginTop: "2px",
                      wordBreak: "break-word",
                    }}
                  >
                    {prod.storeName} · {prod.eta}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginTop: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 800,
                        color: "var(--brand-primary)",
                        fontSize: "0.92rem",
                      }}
                    >
                      S/ {prod.price.toFixed(2)}
                    </span>
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "3px",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                      }}
                    >
                      <Star size={14} color="#f59e0b" fill="#f59e0b" />
                      {prod.rating}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openProductDetail(prod);
                  }}
                  aria-label={t.addToCart}
                  style={{
                    padding: "10px",
                    borderRadius: "12px",
                    border: "none",
                    backgroundColor: "var(--brand-primary)",
                    color: "#ffffff",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Plus size={18} />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}