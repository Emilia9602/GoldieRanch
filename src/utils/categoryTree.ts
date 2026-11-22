import type { Category } from "../types/product.types";

export type CategoryNode = Category & {
    children: Category[];
};

function bySortOrder(a: Category, b: Category) {
    return (
        (a.sort_order ?? 0) - (b.sort_order ?? 0) ||
        a.name.localeCompare(b.name, "sv")
    );
}

export function buildCategoryTree(categories: Category[]): CategoryNode[] {
    return categories
        .filter((category) => category.parent_id === null)
        .sort(bySortOrder)
        .map((parent) => ({
            ...parent,
            children: categories
                .filter((child) => child.parent_id === parent.id)
                .sort(bySortOrder),
        }));
}