export interface CategoryItem {
  id: string;
  nameEs: string;
  nameEn: string;
  tagEs: string;
  tagEn: string;
  badge: string;
}

export interface ProductItem {
  id: string;
  nameEs: string;
  nameEn: string;
  storeName: string;
  category: string;
  price: number;
  rating: string;
  eta: string;
  descriptionEs: string;
  descriptionEn: string;
  tagEs: string;
  tagEn: string;
}

export interface TranslationDict {
  deliverTo: string;
  searchPlaceholder: string;
  categoriesTitle: string;
  featuredTitle: string;
  freeDelivery: string;
  home: string;
  search: string;
  orders: string;
  account: string;
  accountTitle: string;
  openSettings: string;
  accessibilityTitle: string;
  darkModeLabel: string;
  activated: string;
  deactivated: string;
  voiceLabel: string;
  voiceSample: string;
  fontSizeLabel: string;
  fontSmall: string;
  fontMedium: string;
  fontLarge: string;
  languageLabel: string;
  close: string;
  addToCart: string;
  cartTitle: string;
  emptyCart: string;
  subtotal: string;
  delivery: string;
  total: string;
  checkout: string;
  orderConfirmed: string;
  backHome: string;
  locationTitle: string;
  saveAddress: string;
  recentSearches: string;
}

export const CATEGORIES: CategoryItem[] = [
  { id: "hamburguesas", nameEs: "Hamburguesas", nameEn: "Burgers", tagEs: "Oferta especial de hoy", tagEn: "Today's special offer", badge: "🍔" },
  { id: "pizzas", nameEs: "Pizzas", nameEn: "Pizzas", tagEs: "Artesanales y dúos", tagEn: "Artisanal & duos", badge: "🍕" },
  { id: "sandwiches", nameEs: "Sándwiches", nameEn: "Sandwiches", tagEs: "Al paso y wraps", tagEn: "Quick & wraps", badge: "🥪" },
  { id: "frutas", nameEs: "Frutas y Verduras", nameEn: "Fruits & Veggies", tagEs: "Frescos del día", tagEn: "Fresh daily", badge: "🥗" },
  { id: "cocina", nameEs: "Cocina y Hogar", nameEn: "Kitchen & Home", tagEs: "Utensilios y vajilla", tagEn: "Utensils & tableware", badge: "🍽️" },
  { id: "super", nameEs: "Supermercado", nameEn: "Groceries", tagEs: "Despensa rápida", tagEn: "Quick pantry", badge: "🛒" },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "prod-1",
    nameEs: "Hamburguesa con champiñones",
    nameEn: "Mushroom Burger",
    storeName: "Casa Burger",
    category: "hamburguesas",
    price: 24.9,
    rating: "4.8",
    eta: "25-35 min",
    descriptionEs: "Doble carne a la parrilla, queso fundido, champiñones salteados y papas crocantes.",
    descriptionEn: "Double grilled beef, melted cheese, sautéed mushrooms, and crispy fries.",
    tagEs: "Oferta especial de hoy",
    tagEn: "Today's special offer",
  },
  {
    id: "prod-2",
    nameEs: "Hamburguesa de pollo",
    nameEn: "Crispy Chicken Burger",
    storeName: "Casa de las Hamburguesas",
    category: "hamburguesas",
    price: 15.0,
    rating: "4.9",
    eta: "20-30 min",
    descriptionEs: "Pechuga de pollo crocante, papas fritas y gajos de patata al horno.",
    descriptionEn: "Crispy chicken breast, french fries, and baked potato wedges.",
    tagEs: "Tendencias actuales",
    tagEn: "Trending now",
  },
  {
    id: "prod-3",
    nameEs: "Pizza Napolitana",
    nameEn: "Neapolitan Pizza",
    storeName: "Mamma Tomato",
    category: "pizzas",
    price: 35.0,
    rating: "4.8",
    eta: "25-35 min",
    descriptionEs: "Salsa de tomate natural, mozzarella fresca, albahaca y aceite de oliva.",
    descriptionEn: "Natural tomato sauce, fresh mozzarella, basil, and olive oil.",
    tagEs: "Oferta especial de hoy",
    tagEn: "Today's special offer",
  },
  {
    id: "prod-4",
    nameEs: "Sándwich de pollo y palta",
    nameEn: "Chicken & Avocado Sandwich",
    storeName: "Deli Express",
    category: "sandwiches",
    price: 18.5,
    rating: "4.7",
    eta: "15-25 min",
    descriptionEs: "Pan artesanal tostado, pollo deshilachado, palta fresca y vegetales.",
    descriptionEn: "Toasted artisan bread, shredded chicken, fresh avocado, and greens.",
    tagEs: "Tendencias actuales",
    tagEn: "Trending now",
  },
  {
    id: "prod-5",
    nameEs: "Fresas y mix de frutas",
    nameEn: "Strawberries & Fruit Mix",
    storeName: "Mercado Fresco",
    category: "frutas",
    price: 12.0,
    rating: "4.9",
    eta: "15-25 min",
    descriptionEs: "Selección fresca de fresas, manzanas y frutas de estación.",
    descriptionEn: "Fresh selection of strawberries, apples, and seasonal fruits.",
    tagEs: "Frescos del día",
    tagEn: "Fresh daily",
  },
  {
    id: "prod-6",
    nameEs: "Set de cocina y vajilla",
    nameEn: "Kitchen & Tableware Set",
    storeName: "Hogar & Mesa",
    category: "cocina",
    price: 42.0,
    rating: "4.6",
    eta: "30-40 min",
    descriptionEs: "Utensilios prácticos y piezas organizadoras para el hogar.",
    descriptionEn: "Practical utensils and organizer pieces for home.",
    tagEs: "Hogar",
    tagEn: "Home",
  },
];

export const SAVED_ADDRESSES: string[] = [
  "Ate, Lima - Perú",
  "Universidad Tecnológica del Perú (UTP) - Ate",
  "Av. Nicolás Ayllón, Ate - Lima",
];

export const TRANSLATIONS: Record<"es" | "en", TranslationDict> = {
  es: {
    deliverTo: "Entregar en",
    searchPlaceholder: "¿Qué quieres pedir hoy?",
    categoriesTitle: "Categorías",
    featuredTitle: "Destacados cerca de ti",
    freeDelivery: "Envío gratis",
    home: "Inicio",
    search: "Buscar",
    orders: "Pedidos",
    account: "Cuenta",
    accountTitle: "Mi cuenta",
    openSettings: "Ajustes y accesibilidad",
    accessibilityTitle: "Ajustes y Accesibilidad",
    darkModeLabel: "Modo oscuro",
    activated: "Activado",
    deactivated: "Desactivado",
    voiceLabel: "Lectura por voz",
    voiceSample: "Lectura por voz activada en la aplicación.",
    fontSizeLabel: "Tamaño de letra",
    fontSmall: "Pequeño",
    fontMedium: "Mediano",
    fontLarge: "Grande",
    languageLabel: "Idioma",
    close: "Listo",
    addToCart: "Agregar al carrito",
    cartTitle: "Mi carrito",
    emptyCart: "Tu carrito está vacío. Agrega algún producto para continuar.",
    subtotal: "Subtotal",
    delivery: "Envío",
    total: "Total",
    checkout: "Confirmar pedido",
    orderConfirmed: "¡Pedido confirmado con éxito!",
    backHome: "Volver al inicio",
    locationTitle: "Buscar una dirección",
    saveAddress: "Guardar dirección",
    recentSearches: "Búsquedas recientes",
  },
  en: {
    deliverTo: "Deliver to",
    searchPlaceholder: "What do you want to order today?",
    categoriesTitle: "Categories",
    featuredTitle: "Featured near you",
    freeDelivery: "Free delivery",
    home: "Home",
    search: "Search",
    orders: "Orders",
    account: "Account",
    accountTitle: "My account",
    openSettings: "Settings & accessibility",
    accessibilityTitle: "Settings & Accessibility",
    darkModeLabel: "Dark mode",
    activated: "On",
    deactivated: "Off",
    voiceLabel: "Voice reading",
    voiceSample: "Voice reading enabled in the application.",
    fontSizeLabel: "Font size",
    fontSmall: "Small",
    fontMedium: "Medium",
    fontLarge: "Large",
    languageLabel: "Language",
    close: "Done",
    addToCart: "Add to cart",
    cartTitle: "My cart",
    emptyCart: "Your cart is empty. Add an item to continue.",
    subtotal: "Subtotal",
    delivery: "Delivery",
    total: "Total",
    checkout: "Place order",
    orderConfirmed: "Order confirmed successfully!",
    backHome: "Back to home",
    locationTitle: "Search an address",
    saveAddress: "Save address",
    recentSearches: "Recent searches",
  },
};