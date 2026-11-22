
import { useEffect, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";
import { useCategories } from "../../../hooks/useCategories";
import LogoutButton from "../../../components/admin/LogoutButton";
import { buildCategoryTree } from "../../../utils/categoryTree";
import NavIcon from "./navIcons";
import {
    BRAND,
    COLLECTION,
    INFO_LINKS,
    QUICK_LINKS,
    ROUTES,
    categoryPath,
} from "./navConfig";

export default function MobileNavigation() {
    const [open, setOpen] = useState(false);
    const [expandedIds, setExpandedIds] = useState<number[]>([]);

    const { role } = useAuth();
    const { data: categories } = useCategories();
    const location = useLocation();
    const navigate = useNavigate();

    const categoryTree = buildCategoryTree(categories ?? []);
    const isActive = (path: string) => location.pathname === path;

    // Lås scrollen på sidan bakom när menyn är öppen
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "auto";

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [open]);

    // Stäng menyn med Escape
    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") setOpen(false);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open]);

    const closeMenu = () => setOpen(false);

    const toggleCategory = (id: number) => {
        setExpandedIds((current) =>
            current.includes(id)
                ? current.filter((categoryId) => categoryId !== id)
                : [...current, id]
        );
    };

    const handleSearch = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const query = new FormData(e.currentTarget).get("q")?.toString().trim();
        if (!query) return;

        navigate(`${ROUTES.search}?q=${encodeURIComponent(query)}`);
        closeMenu();
    };

    const quickLinkClass = (path: string, tone?: "sale") => {
        const color = tone === "sale" ? "text-[#9B6257]" : "text-[#342D26]";

        return `flex items-center gap-2.5 h-[52px] px-3.5 rounded-xl border text-[11px] uppercase tracking-[0.1em] font-semibold transition-colors ${isActive(path)
            ? "bg-[#D9BE95] border-[#CFB58C] text-[#342D26] shadow-sm"
            : `bg-[#FAF7F2] border-[#D9BE95]/60 ${color} hover:bg-[#CFB58C]/30`
            }`;
    };

    const logo = (
        <Link to={ROUTES.home} onClick={closeMenu} className="flex items-center gap-2 shrink-0 group">
            <img
                src={BRAND.logo}
                alt={`${BRAND.name} logga`}
                className="w-9 h-9 object-contain rounded-full"
            />

            <span className="text-[11px] uppercase tracking-[0.3em] font-semibold text-[#8C6843] group-hover:text-[#342D26] transition-colors">
                {BRAND.name}
            </span>
        </Link>
    );

    const cartLink = (
        <Link
            to={ROUTES.cart}
            onClick={closeMenu}
            aria-label="Varukorg"
            className="w-11 h-11 inline-flex items-center justify-center text-[#6B625A] hover:text-[#342D26]"
        >
            <NavIcon name="cart" />
        </Link>
    );

    const searchField = (id: string) => (
        <form onSubmit={handleSearch} role="search">
            <label htmlFor={id} className="sr-only">
                Sök produkter
            </label>

            <div className="flex items-center gap-2 h-10 px-3 rounded-xl border border-[#D9BE95]/60 bg-[#FAF6EE] text-[#6B625A] focus-within:border-[#8C6843]">
                <NavIcon name="search" className="w-4 h-4 shrink-0" />

                <input
                    id={id}
                    name="q"
                    type="search"
                    placeholder="Sök produkter"
                    className="w-full bg-transparent outline-none text-sm text-[#342D26] placeholder:text-[#6B625A]"
                />
            </div>
        </form>
    );

    return (
        <>
            {/* Header högst upp */}
            <header className="lg:hidden sticky top-0 z-40 w-full border-b border-[#D9BE95]/60 bg-[#FAF7F2]/90 backdrop-blur-md">
                <div className="pl-4 pr-3 pt-2.5 pb-3 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between">
                        {logo}

                        <div className="flex items-center gap-0.5">
                            {cartLink}

                            <button
                                type="button"
                                onClick={() => setOpen(true)}
                                aria-label="Öppna meny"
                                aria-expanded={open}
                                aria-controls="mobile-menu"
                                className="w-11 h-11 inline-flex items-center justify-center"
                            >
                                <span className="w-9 h-9 rounded-[10px] bg-[#D9BE95]/50 border border-[#CFB58C] text-[#342D26] flex items-center justify-center">
                                    <NavIcon name="menu" className="w-[18px] h-[18px]" />
                                </span>
                            </button>
                        </div>
                    </div>

                    {searchField("mobile-search")}
                </div>
            </header>

            {/* Utfälld meny över hela skärmen */}
            <div
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Meny"
                className={`lg:hidden fixed inset-0 z-50 flex flex-col bg-[#FAF6EE] transition-all duration-300 ${open
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-3 pointer-events-none invisible"
                    }`}
            >
                <div className="pl-4 pr-3 pt-2.5 pb-3 flex flex-col gap-2.5 border-b border-[#D9BE95]/60 bg-[#FAF7F2]">
                    <div className="flex items-center justify-between">
                        {logo}

                        <div className="flex items-center gap-0.5">
                            {cartLink}

                            <button
                                type="button"
                                onClick={closeMenu}
                                aria-label="Stäng meny"
                                className="w-11 h-11 inline-flex items-center justify-center"
                            >
                                <span className="w-9 h-9 rounded-[10px] bg-[#D9BE95] border border-[#CFB58C] text-[#342D26] flex items-center justify-center">
                                    <NavIcon name="close" className="w-[18px] h-[18px]" />
                                </span>
                            </button>
                        </div>
                    </div>

                    {searchField("mobile-menu-search")}
                </div>

                <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 pt-5 pb-8">

                    {/* Snabbval */}
                    <span className="text-[11px] uppercase font-bold tracking-[0.25em] text-[#8C6843]">
                        Snabbval
                    </span>

                    <div className="grid grid-cols-2 gap-2 mt-3">
                        {QUICK_LINKS.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={closeMenu}
                                className={quickLinkClass(link.to, link.tone)}
                            >
                                <NavIcon name={link.icon} />
                                {link.label}
                            </Link>
                        ))}

                        {role === "admin" && (
                            <Link
                                to={ROUTES.admin}
                                onClick={closeMenu}
                                className={quickLinkClass(ROUTES.admin)}
                            >
                                <NavIcon name="admin" />
                                Admin
                            </Link>
                        )}
                    </div>

                    {/* Produktkategorier från Supabase */}
                    <div className="mt-5 rounded-xl bg-[#FAF7F2] border border-[#D9BE95]/60 overflow-hidden">
                        <div className="px-3.5 py-2 bg-[#D9BE95]/40 border-b border-[#D9BE95]/60">
                            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#342D26]">
                                Produktkategorier
                            </span>
                        </div>

                        {categoryTree.length === 0 && (
                            <p className="px-3.5 py-3 text-sm text-[#6B625A]">
                                Kategorierna visas här när de har skapats i admin.
                            </p>
                        )}

                        {categoryTree.map((parent) => {
                            const isExpanded = expandedIds.includes(parent.id);
                            const panelId = `mobile-category-${parent.id}`;

                            return (
                                <div key={parent.id} className="border-b border-[#D9BE95]/60 last:border-b-0">
                                    <button
                                        type="button"
                                        onClick={() => toggleCategory(parent.id)}
                                        aria-expanded={isExpanded}
                                        aria-controls={panelId}
                                        className="w-full min-h-[52px] px-3.5 flex items-center justify-between text-left text-[15px] font-semibold text-[#342D26]"
                                    >
                                        {parent.name}

                                        <NavIcon
                                            name="chevron"
                                            className={`w-4 h-4 text-[#8C6843] transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                                        />
                                    </button>

                                    {isExpanded && (
                                        <div id={panelId} className="px-3.5 pb-2.5 flex flex-col">
                                            {parent.children.map((child) => (
                                                <Link
                                                    key={child.id}
                                                    to={categoryPath(child.slug)}
                                                    onClick={closeMenu}
                                                    className={`flex items-center min-h-11 pl-3 border-l-2 border-[#D9BE95]/60 text-sm transition-colors ${isActive(categoryPath(child.slug))
                                                        ? "text-[#342D26] font-semibold"
                                                        : "text-[#6B625A] hover:text-[#342D26]"
                                                        }`}
                                                >
                                                    {child.name}
                                                </Link>
                                            ))}

                                            <Link
                                                to={categoryPath(parent.slug)}
                                                onClick={closeMenu}
                                                className="flex items-center min-h-11 pl-3 border-l-2 border-[#D9BE95]/60 text-[13px] font-bold text-[#8C6843] hover:text-[#342D26]"
                                            >
                                                Visa allt inom {parent.name}
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Egen kollektion */}
                    <Link
                        to={ROUTES.collection}
                        onClick={closeMenu}
                        className="mt-4 flex items-center gap-3.5 p-3 rounded-xl bg-[#D9BE95]/20 border border-[#D9BE95]/60 transition-colors hover:bg-[#CFB58C]/30"
                    >
                        <span className="flex-1 min-w-0 flex flex-col pl-1">
                            <span className="text-[10px] uppercase tracking-[0.18em] font-bold text-[#8C6843]">
                                {COLLECTION.eyebrow}
                            </span>

                            <span className="text-[15px] font-bold text-[#342D26]">
                                {COLLECTION.title}
                            </span>

                            <span className="text-[13px] text-[#6B625A]">
                                {COLLECTION.description}
                            </span>
                        </span>

                        <img
                            src={COLLECTION.image}
                            alt={COLLECTION.imageAlt}
                            className="w-[76px] h-[76px] shrink-0 object-cover object-[50%_25%] rounded-[10px]"
                        />
                    </Link>

                    {/* Information */}
                    <div className="mt-4 rounded-xl bg-[#FAF7F2] border border-[#D9BE95]/60 overflow-hidden">
                        <div className="px-3.5 py-2 bg-[#D9BE95]/40 border-b border-[#D9BE95]/60">
                            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#342D26]">
                                Information
                            </span>
                        </div>

                        <div className="divide-y divide-[#D9BE95]/60">
                            {INFO_LINKS.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    onClick={closeMenu}
                                    className="flex items-center gap-3 px-3.5 min-h-12 text-sm text-[#6B625A] hover:bg-[#CFB58C]/15 hover:text-[#342D26] transition-colors"
                                >
                                    <NavIcon name={link.icon} className="w-[18px] h-[18px] shrink-0 text-[#8C6843]" />
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {role === "admin" && (
                        <div className="mt-4 pt-4 border-t border-[#D9BE95]/60">
                            <LogoutButton
                                onRequestLogout={closeMenu}
                                className="w-full min-h-11 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-[#E7B4B4] bg-[#FAF7F2] text-sm font-semibold text-[#9B6257] transition-colors hover:bg-[#F4DADA]"
                            />
                        </div>
                    )}

                    <button
                        type="button"
                        onClick={closeMenu}
                        className="w-full mt-4 h-12 rounded-xl bg-[#D9BE95] text-[#342D26] text-xs uppercase tracking-[0.18em] font-semibold border border-[#CFB58C]"
                    >
                        Stäng meny
                    </button>
                </div>
            </div>
        </>
    );
}
