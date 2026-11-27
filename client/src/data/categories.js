// Our shop categories. Each one groups several categories of the DummyJSON API.
// "api" holds the DummyJSON category slugs that belong to it.
export const categories = [
    {
        slug: "electronics", color: "#2f5fc4", name: "Electronics", icon: "bi-phone",
        blurb: "Phones, laptops, tablets",
        api: ["smartphones", "laptops", "tablets", "mobile-accessories"]
    },
    {
        slug: "fashion", color: "#b8336a", name: "Fashion", icon: "bi-handbag",
        blurb: "Clothes, bags, watches",
        api: ["mens-shirts", "tops", "womens-dresses", "womens-bags",
            "womens-jewellery", "sunglasses", "mens-watches", "womens-watches"]
    },
    {
        slug: "shoes", color: "#c9560f", name: "Shoes", icon: "bi-person-walking",
        blurb: "Sneakers and everyday shoes",
        api: ["mens-shoes", "womens-shoes"]
    },
    {
        slug: "home-living", color: "#9a6a12", name: "Home & living", icon: "bi-house-heart",
        blurb: "Furniture, decor, kitchen",
        api: ["furniture", "home-decoration", "kitchen-accessories"]
    },
    {
        slug: "beauty", color: "#7c46c8", name: "Beauty", icon: "bi-flower1",
        blurb: "Skin care, makeup, perfume",
        api: ["beauty", "skin-care", "fragrances"]
    },
    {
        slug: "sports", color: "#0b7f8a", name: "Sports", icon: "bi-trophy",
        blurb: "Gear and accessories",
        api: ["sports-accessories"]
    },
    {
        slug: "groceries", color: "#5b8a14", name: "Groceries", icon: "bi-basket3",
        blurb: "Everyday food and drinks",
        api: ["groceries"]
    },
    {
        slug: "automotive", color: "#475569", name: "Automotive", icon: "bi-car-front",
        blurb: "Cars and motorcycles",
        api: ["vehicle", "motorcycle"]
    }
]

// Find our department of a DummyJSON category slug (for the colored dot on the cards)
export function getDepartment(apiSlug) {
    return categories.find(cat => cat.api.includes(apiSlug)) || null
}
