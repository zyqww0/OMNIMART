import axios from "axios"
import { categories } from "../data/categories"

// Free products API: https://dummyjson.com/docs/products
const url = "https://dummyjson.com/products"

// We only ask for what the cards need, so the response stays small
const cardFields = "title,price,discountPercentage,rating,thumbnail,brand,category,stock"

// limit=0 means "give me everything"
export async function getProducts(slug = "all", q = "") {
    if (q) {
        const res = await axios.get(`${url}/search?q=${encodeURIComponent(q)}&limit=0&select=${cardFields}`)
        return res.data.products
    }

    if (slug === "all") {
        const res = await axios.get(`${url}?limit=0&select=${cardFields}`)
        return res.data.products
    }

    const category = categories.find(c => c.slug === slug)
    if (!category) return []

    // one of our categories = several API categories, so we call them together
    const responses = await Promise.all(
        category.api.map(apiSlug =>
            axios.get(`${url}/category/${apiSlug}?limit=0&select=${cardFields}`))
    )
    return responses.flatMap(res => res.data.products)
}

export async function getTopRated(limit = 8) {
    const res = await axios.get(`${url}?limit=${limit}&sortBy=rating&order=desc&select=${cardFields}`)
    return res.data.products
}

export async function getBestDeals(limit = 6) {
    const res = await axios.get(`${url}?limit=${limit}&sortBy=discountPercentage&order=desc&select=${cardFields}`)
    return res.data.products
}

export async function getProduct(id) {
    const res = await axios.get(`${url}/${id}`)
    return res.data
}

export async function getRelated(category, id) {
    const res = await axios.get(`${url}/category/${category}?limit=5&select=${cardFields}`)
    return res.data.products.filter(p => p.id !== Number(id)).slice(0, 4)
}
