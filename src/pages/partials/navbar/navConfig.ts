import type { NavIconName } from "./navIcons";

export const ROUTES = {
    home: "/",
    shop: "/shop",
    news: "/news",
    sale: "/sale",
    treatments: "/treatments",
    about: "/about-us",
    contact: "/contact",
    returns: "/returns",
    cart: "/cart",
    search: "/search",
    collection: "/collection",
    admin: "/admin",
} as const;

export const categoryPath = (slug: string) => `${ROUTES.shop}/${slug}`;

export const BRAND = {
    name: "Goldie Ranch",
    logo: "/images/Logga.png",
};

export const SHOP_LABEL = "Shop";

export type NavLink = {
    label: string;
    to: string;
    tone?: "sale";
};

// "shop" markerar var Shop-länken med utfällbar meny hamnar i raden.
export const MAIN_LINKS: (NavLink | "shop")[] = [
    { label: "Hem", to: ROUTES.home },
    "shop",
    { label: "Nyheter", to: ROUTES.news },
    { label: "Rea", to: ROUTES.sale, tone: "sale" },
    { label: "Behandlingar", to: ROUTES.treatments },
    { label: "Om oss", to: ROUTES.about },
    { label: "Kontakt", to: ROUTES.contact },
];

export type IconLink = NavLink & { icon: NavIconName };

export const QUICK_LINKS: IconLink[] = [
    { label: "Shop", to: ROUTES.shop, icon: "bag" },
    { label: "Nyheter", to: ROUTES.news, icon: "sparkle" },
    { label: "Rea", to: ROUTES.sale, icon: "tag", tone: "sale" },
    { label: "Behandlingar", to: ROUTES.treatments, icon: "heart" },
];

export const INFO_LINKS: IconLink[] = [
    { label: "Om oss", to: ROUTES.about, icon: "users" },
    { label: "Kontakta oss", to: ROUTES.contact, icon: "mail" },
    { label: "Retur & reklamation", to: ROUTES.returns, icon: "return" },
];

export const COLLECTION = {
    eyebrow: "Vårt eget märke",
    title: "Goldie Ranch-kollektionen",
    description: "Kepsar, t-shirts och mer",
    image: "/images/goldieAnimated.png",
    imageAlt: "Goldie, Goldie Ranchs maskot",
};