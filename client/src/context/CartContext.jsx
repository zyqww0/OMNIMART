import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthContext";
import { getUserData, saveCart } from "../services/user.service";
import { toSnapshot } from "../utils/price";

const CartContext = createContext(null)

// When a user logs in we join the cart saved on the server with the cart of this
// browser. If the same product is in both we keep the bigger quantity.
function mergeCarts(localCart, serverCart) {
    const merged = [...serverCart]
    localCart.forEach(localItem => {
        const found = merged.find(item => item.id === localItem.id)
        if (found) {
            found.qty = Math.max(found.qty, localItem.qty)
        } else {
            merged.push(localItem)
        }
    })
    return merged
}

export const CartProvider = ({ children }) => {

    const { user } = useAuth()
    const userId = user ? user.id : null

    const [cart, setCart] = useState(() => {
        const items = localStorage.getItem("cart")
        return items ? JSON.parse(items) : []
    })

    // true only after we loaded the server cart, so we never overwrite it with an empty one
    const synced = useRef(false)

    useEffect(() => {
        if (!userId) return
        let cancelled = false

        getUserData()
            .then(res => {
                if (cancelled) return
                setCart(localCart => mergeCarts(localCart, res.data.cart))
                synced.current = true
            })
            .catch(() => { })

        return () => {
            cancelled = true
            synced.current = false
        }
    }, [userId])

    // save every change: in the browser always, in the database if logged in
    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart))
        if (userId && synced.current) {
            saveCart(cart).catch(() => { })
        }
    }, [cart, userId])

    const addToCart = (product, qty = 1) => {
        setCart(initCart => {
            const existingProduct = initCart.find(item => item.id === product.id)
            if (existingProduct) {
                return initCart.map(item => {
                    return item.id === product.id ?
                        { ...item, qty: item.qty + qty } : item
                })
            }
            return [...initCart, { ...toSnapshot(product), qty }]
        })
    }

    const increaseQty = (productId) => {
        setCart(initCart => initCart.map(item => {
            return item.id === productId ? { ...item, qty: item.qty + 1 } : item
        }))
    }

    const decreaseQty = (productId) => {
        setCart(initCart => initCart.map(item => {
            return item.id === productId && item.qty > 1 ?
                { ...item, qty: item.qty - 1 } : item
        }))
    }

    const removeFromCart = (productId) => {
        setCart(initCart => initCart.filter(item => item.id !== productId))
    }

    const clearCart = () => {
        setCart([])
    }

    const totalItems = cart.reduce((total, item) => total + item.qty, 0)
    const subtotal = cart.reduce((total, item) => total + item.price * item.qty, 0)

    return (
        <CartContext.Provider value={{
            cart, addToCart, increaseQty, decreaseQty,
            removeFromCart, clearCart, totalItems, subtotal
        }}>
            {children}
        </CartContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
    return useContext(CartContext)
}
