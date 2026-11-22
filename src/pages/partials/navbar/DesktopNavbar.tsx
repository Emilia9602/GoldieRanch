import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";
import { useCategories } from "../../../hooks/useCategories";
import LogoutButton from "../../../components/admin/LogoutButton";
import { buildCategoryTree } from "../../../utils/categoryTree";
import NavIcon from "./navIcons";
import {
    BRAND,
    COLLECTION,
    MAIN_LINKS,
    ROUTES,
    SHOP_LABEL,
    categoryPath,
} from "./navConfig";

export default function DesktopNavbar() {
    const location = useLocation();
    const { role } = useAuth();
    const { data: categories } = useCategories();

    const [shopOpen, setShopOpen] = useState(false);

    const categoryTree = buildCategoryTree(categories ?? []);

    const isActive = (path: string) => location.pathname === path;

    const isShopActive =
        location.pathname === ROUTES.shop ||
        location.pathname.startsWith(`${ROUTES.shop}/`) ||
        location.pathname === ROUTES.collection;

    useEffect(() => {
        if (!shopOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setShopOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [shopOpen]);

    const closeShop = () => setShopOpen(false);

    const base =
        "relative text-[12px] uppercase tracking-[0.2em] font-semibold transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:rounded-full after:bg-[#D9BE95] after:transition-all";

    const linkStyle = (active: boolean, tone?: "sale") => {
        const color =
            tone === "sale"
                ? "text-[#9B6257] hover:text-[#B85C5C]"
                : active
                    ? "text-[#342D26]"
                    : "text-[#6B625A] hover:text-[#342D26]";

        return `${base} ${color} ${active
                ? "after:w-full"
                : "after:w-0 hover:after:w-full"
            }`;
    };

    const iconButton =
        "w-11 h-11 inline-flex items-center justify-center rounded-full text-[#6B625A] transition-colors hover:text-[#342D26] hover:bg-[#D9BE95]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C6843]";

    return (
        <nav className="hidden lg:block w-full border-b border-[#D9BE95]/60 bg-[#FAF7F2]/80 backdrop-blur-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-6">

                {/* Logotyp */}
                <Link
                    to={ROUTES.home}
                    className="flex items-center gap-3 shrink-0 group"
                >
                    <img
                        src={BRAND.logo}
                        alt={`${BRAND.name} logga`}
                        className="w-10 h-10 object-contain rounded-full"
                    />

                    <span className="text-[12px] uppercase tracking-[0.3em] font-semibold text-[#6F5D48] transition-colors group-hover:text-[#6F4E2E]">
                        {BRAND.name}
                    </span>
                </Link>

                {/* Huvudnavigation */}
                <div className="h-full flex items-center gap-6">
                    {MAIN_LINKS.map((link) => {
                        if (link === "shop") {
                            return (
                                <div
                                    key="shop"
                                    className="h-full flex items-center"
                                    onMouseEnter={() => setShopOpen(true)}
                                    onMouseLeave={closeShop}
                                    onFocus={() => setShopOpen(true)}
                                    onBlur={(e) => {
                                        if (
                                            !e.currentTarget.contains(
                                                e.relatedTarget as Node
                                            )
                                        ) {
                                            closeShop();
                                        }
                                    }}
                                >
                                    <Link
                                        to={ROUTES.shop}
                                        onClick={closeShop}
                                        aria-expanded={shopOpen}
                                        aria-haspopup="true"
                                        className={`${linkStyle(isShopActive)} inline-flex items-center gap-1.5`}
                                    >
                                        {SHOP_LABEL}

                                        <NavIcon
                                            name="chevron"
                                            className={`w-3.5 h-3.5 transition-transform duration-200 ${shopOpen
                                                    ? "rotate-180"
                                                    : ""
                                                }`}
                                        />
                                    </Link>

                                    {/* Utfällbar shopmeny */}
                                    <div
                                        className={`absolute inset-x-0 top-full transition-all duration-200 ${shopOpen
                                                ? "visible opacity-100 translate-y-0 pointer-events-auto"
                                                : "invisible opacity-0 -translate-y-1 pointer-events-none"
                                            }`}
                                    >
                                        <div className="max-w-6xl mx-auto px-4 pt-3">
                                            <div className="flex gap-8 rounded-xl border border-[#D9BE95]/50 bg-[#FAF7F2] px-8 pt-7 pb-8 shadow-lg">

                                                {/* Kategorier */}
                                                {categoryTree.length === 0 && (
                                                    <p className="flex-1 text-sm text-[#6B625A]">
                                                        Kategorierna visas här när de har skapats i admin.
                                                    </p>
                                                )}

                                                {categoryTree.map((parent) => (
                                                    <div
                                                        key={parent.id}
                                                        className="flex-1 min-w-0 flex flex-col"
                                                    >
                                                        <Link
                                                            to={categoryPath(parent.slug)}
                                                            onClick={closeShop}
                                                            className="mb-2 text-[11px] uppercase tracking-[0.16em] font-bold text-[#8C6843] hover:text-[#6F4E2E] transition-colors"
                                                        >
                                                            {parent.name}
                                                        </Link>

                                                        {parent.children.map((child) => (
                                                            <Link
                                                                key={child.id}
                                                                to={categoryPath(child.slug)}
                                                                onClick={closeShop}
                                                                className={`-mx-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors ${isActive(categoryPath(child.slug))
                                                                        ? "bg-[#D9BE95]/30 text-[#342D26]"
                                                                        : "text-[#6B625A] hover:bg-[#D9BE95]/20 hover:text-[#342D26]"
                                                                    }`}
                                                            >
                                                                {child.name}
                                                            </Link>
                                                        ))}

                                                        <Link
                                                            to={categoryPath(parent.slug)}
                                                            onClick={closeShop}
                                                            className="mt-2.5 inline-flex items-center gap-2 text-[13px] font-bold text-[#8C6843] hover:text-[#6F4E2E] transition-colors group"
                                                        >
                                                            Visa allt inom {parent.name}

                                                            {/* Ny pilikon */}
                                                            <svg
                                                                aria-hidden="true"
                                                                viewBox="0 0 20 20"
                                                                fill="none"
                                                                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                                                            >
                                                                <path
                                                                    d="M4 10h12m-5-5 5 5-5 5"
                                                                    stroke="currentColor"
                                                                    strokeWidth="1.5"
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                />
                                                            </svg>
                                                        </Link>
                                                    </div>
                                                ))}

                                                {/* Kollektion */}
                                                <Link
                                                    to={ROUTES.collection}
                                                    onClick={closeShop}
                                                    className="w-64 shrink-0 flex flex-col gap-1 rounded-xl bg-[#D9BE95]/20 p-3.5 pb-4 transition-colors hover:bg-[#D9BE95]/30 group"
                                                >
                                                    <img
                                                        src={COLLECTION.image}
                                                        alt={COLLECTION.imageAlt}
                                                        className="w-full h-[170px] object-cover object-[50%_26%] rounded-[10px] mb-2.5 transition-transform duration-300 group-hover:scale-[1.02]"
                                                    />

                                                    <span className="text-[11px] uppercase tracking-[0.16em] font-bold text-[#8C6843]">
                                                        {COLLECTION.eyebrow}
                                                    </span>

                                                    <span className="text-base font-bold text-[#342D26]">
                                                        {COLLECTION.title}
                                                    </span>

                                                    <span className="text-[13px] text-[#6B625A]">
                                                        {COLLECTION.description}
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={linkStyle(
                                    isActive(link.to),
                                    link.tone
                                )}
                            >
                                {link.label}
                            </Link>
                        );
                    })}

                    {/* Admin */}
                    {role === "admin" && (
                        <>
                            <Link
                                to={ROUTES.admin}
                                className={linkStyle(
                                    location.pathname.startsWith(ROUTES.admin)
                                )}
                            >
                                Admin
                            </Link>

                            <LogoutButton className="relative inline-flex items-center gap-2 cursor-pointer text-[12px] uppercase tracking-[0.2em] font-semibold text-[#9B6257] transition-colors hover:text-[#B85C5C] whitespace-nowrap" />
                        </>
                    )}
                </div>

                {/* Ikoner */}
                <div className="flex items-center gap-1 shrink-0">
                    <Link
                        to={ROUTES.search}
                        aria-label="Sök"
                        className={iconButton}
                    >
                        <NavIcon name="search" />
                    </Link>

                    <Link
                        to={ROUTES.cart}
                        aria-label="Varukorg"
                        className={iconButton}
                    >
                        <NavIcon name="cart" />
                    </Link>
                </div>
            </div>
        </nav>
    );
}
