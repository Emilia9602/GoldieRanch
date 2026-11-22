import type { ReactNode } from "react";

export type NavIconName =
    | "bag"
    | "cart"
    | "sparkle"
    | "tag"
    | "heart"
    | "users"
    | "mail"
    | "return"
    | "search"
    | "chevron"
    | "menu"
    | "close"
    | "admin";

type Props = {
    name: NavIconName;
    className?: string;
};

const paths: Record<NavIconName, ReactNode> = {
    bag: <path d="M6 7.5h12l1.125 13.125H4.875L6 7.5Zm2.25 0V6a3.75 3.75 0 0 1 7.5 0v1.5" />,
    sparkle: <path d="M12 3.75 14.25 9.75 20.25 12 14.25 14.25 12 20.25 9.75 14.25 3.75 12 9.75 9.75 12 3.75Z" />,
    tag: (
        <>
            <path d="m9 4.5 10.5 10.5-5.25 5.25L3.75 9.75V4.5H9Z" />
            <circle cx="7.125" cy="7.125" r=".75" fill="currentColor" />
        </>
    ),
    cart: (
        <>
            <path d="M5 8h14l1.5 12H3.5L5 8Z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            <path d="M9 13h6" />
        </>
    ),
    heart: <path d="M12 21s-7-4.35-7-10a4 4 0 0 1 7-2.65A4 4 0 0 1 19 11c0 5.65-7 10-7 10Z" />,
    users: (
        <>
            <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="10" cy="7" r="4" />
            <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </>
    ),
    mail: (
        <>
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
        </>
    ),
    return: (
        <>
            <path d="M9 14 4 9l5-5" />
            <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H13" />
        </>
    ),
    search: (
        <>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
        </>
    ),
    chevron: <path d="m19.5 8.25-7.5 7.5-7.5-7.5" />,
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="M6 6l12 12M18 6 6 18" />,
    admin: (
        <>
            <path d="M10.5 2.25h3l.5 2.25a7.75 7.75 0 0 1 2.1.87l1.95-1.2 2.12 2.12-1.2 1.95c.37.65.66 1.35.87 2.1l2.25.5v3l-2.25.5a7.75 7.75 0 0 1-.87 2.1l1.2 1.95-2.12 2.12-1.95-1.2a7.75 7.75 0 0 1-2.1.87l-.5 2.25h-3l-.5-2.25a7.75 7.75 0 0 1-2.1-.87l-1.95 1.2-2.12-2.12 1.2-1.95a7.75 7.75 0 0 1-.87-2.1l-2.25-.5v-3l2.25-.5c.2-.75.5-1.45.87-2.1l-1.2-1.95L5.95 4.17l1.95 1.2a7.75 7.75 0 0 1 2.1-.87l.5-2.25Z" />
            <circle cx="12" cy="12" r="3" />
        </>
    ),
};

export default function NavIcon({ name, className = "w-5 h-5" }: Props) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            {paths[name]}
        </svg>
    );
}