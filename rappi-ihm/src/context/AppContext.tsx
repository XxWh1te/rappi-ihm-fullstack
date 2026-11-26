import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { TRANSLATIONS, type TranslationDict } from "../data/mockData";

export type LanguageCode = "es" | "en";
export type ThemeMode = "light" | "dark";
export type FontSizeMode = "small" | "medium" | "large";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface AuthUser {
  id: number;
  nombre: string;
  correo: string;
}

const API_BASE_URL = "http://localhost:8080/api";

interface AppContextValue {
  screen: string;
  setScreen: (screen: string) => void;
  goToHomeFromIntro: () => void;
  address: string;
  setAddress: (address: string) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleDarkMode: () => void;
  voiceEnabled: boolean;
  toggleVoice: () => void;
  speakText: (text: string) => void;
  fontSize: FontSizeMode;
  setFontSize: (size: FontSizeMode) => void;
  isAccessibilityOpen: boolean;
  setIsAccessibilityOpen: (open: boolean) => void;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  cartCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  user: AuthUser | null;
  login: (correo: string, password: string) => Promise<{ ok: boolean; message?: string }>;
  logout: () => void;
  t: TranslationDict;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

const FONT_SCALES: Record<FontSizeMode, number> = {
  small: 0.9,
  medium: 1,
  large: 1.22,
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [screen, setScreen] = useState<string>("splash");
  const [address, setAddress] = useState<string>("Ate, Lima - Perú");
  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem("rappi_lang");
    return saved === "en" ? "en" : "es";
  });
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem("rappi_theme");
    return saved === "dark" ? "dark" : "light";
  });
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(() => {
    return localStorage.getItem("rappi_voice") === "true";
  });
  const [fontSize, setFontSize] = useState<FontSizeMode>(() => {
    const saved = localStorage.getItem("rappi_font");
    return saved === "small" || saved === "large" ? saved : "medium";
  });
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState<boolean>(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const [user, setUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem("rappi_user");
      return saved ? (JSON.parse(saved) as AuthUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem("rappi_lang", language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem("rappi_theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("rappi_voice", String(voiceEnabled));
    if (!voiceEnabled && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [voiceEnabled]);

  useEffect(() => {
    localStorage.setItem("rappi_font", fontSize);
    const scale = FONT_SCALES[fontSize] ?? 1;
    document.documentElement.style.setProperty("--font-scale", String(scale));
  }, [fontSize]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("rappi_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("rappi_user");
    }
  }, [user]);

  const t = TRANSLATIONS[language];
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const speakText = (text: string) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "en" ? "en-US" : "es-PE";
    window.speechSynthesis.speak(utterance);
  };

  const goToHomeFromIntro = () => {
    setScreen("home");
    speakText(language === "en" ? "Welcome to the app" : "Bienvenido a la aplicación");
  };

  const toggleDarkMode = () => {
    setTheme((prev) => {
      const next: ThemeMode = prev === "dark" ? "light" : "dark";
      if (voiceEnabled) {
        const msg =
          language === "en"
            ? `Dark mode ${next === "dark" ? "enabled" : "disabled"}`
            : `Modo oscuro ${next === "dark" ? "activado" : "desactivado"}`;
        speakText(msg);
      }
      return next;
    });
  };

  const toggleVoice = () => {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (next && typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(TRANSLATIONS[language].voiceSample);
        utterance.lang = language === "en" ? "en-US" : "es-PE";
        window.speechSynthesis.speak(utterance);
      }
      return next;
    });
  };

  const login = async (
    correo: string,
    password: string
  ): Promise<{ ok: boolean; message?: string }> => {
    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ correo, password }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errMsg =
          data.message ||
          (language === "en" ? "Invalid email or password" : "Correo o contraseña incorrectos");
        speakText(errMsg);
        return { ok: false, message: errMsg };
      }

      const loggedUser: AuthUser = {
        id: Number(data.id),
        nombre: String(data.nombre ?? ""),
        correo: String(data.correo ?? correo),
      };

      setUser(loggedUser);
      speakText(
        language === "en"
          ? `Welcome back, ${loggedUser.nombre}`
          : `Bienvenido, ${loggedUser.nombre}`
      );
      return { ok: true };
    } catch {
      const netMsg =
        language === "en"
          ? "Could not connect to the server"
          : "No se pudo conectar con el servidor";
      speakText(netMsg);
      return { ok: false, message: netMsg };
    }
  };

  const logout = () => {
    setUser(null);
    speakText(language === "en" ? "Session closed" : "Sesión cerrada");
  };

  return (
    <AppContext.Provider
      value={{
        screen,
        setScreen,
        goToHomeFromIntro,
        address,
        setAddress,
        language,
        setLanguage,
        theme,
        setTheme,
        toggleDarkMode,
        voiceEnabled,
        toggleVoice,
        speakText,
        fontSize,
        setFontSize,
        isAccessibilityOpen,
        setIsAccessibilityOpen,
        cart,
        setCart,
        cartCount,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        user,
        login,
        logout,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp debe usarse dentro de AppProvider");
  }
  return ctx;
}