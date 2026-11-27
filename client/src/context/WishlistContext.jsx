import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthContext";
import { getUserData, saveWishlist } from "../services/user.service";
import { toSnapshot } from "../utils/price";

const WishlistContext = createContext(null)

export const WishlistProvider = ({ children }) => {

    const { user } = useAuth()
    const userId = user ? user.id : null

    const [wishlist, setWishlist] = useState(() => {
        const items = localStorage.getItem("wishlist")
        return items ? JSON.parse(items) : []
    })

    const synced = useRef(false)

    // join the saved wish list with the one in this browser (no duplicates)
    useEffect(() => {
        if (!userId) return
        let cancelled = false

        getUserData()
            .then(res => {
                if (cancelled) return
                setWishlist(localList => {
                    const merged = [...res.data.wishlist]
                    localList.forEach(item => {
                        if (!merged.some(m => m.id === item.id)) merged.push(item)
                    })
                    return merged
                })
                synced.current = true
            })
            .catch(() => { })

        return () => {
            cancelled = true
            synced.current = false
        }
    }, [userId])

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(wishlist))
        if (userId && synced.current) {
            saveWishlist(wishlist).catch(() => { })
        }
    }, [wishlist, userId])

    const isInWishlist = (productId) => {
        return wishlist.some(item => item.id === productId)
    }

    // heart button: add if it is not there, remove if it is
    const toggleWishlist = (product) => {
        setWishlist(initList => {
            if (initList.some(item => item.id === product.id)) {
                return initList.filter(item => item.id !== product.id)
            }
            return [...initList, toSnapshot(product)]
        })
    }

    const clearWishlist = () => {
        setWishlist([])
    }

    return (
        <WishlistContext.Provider value={{
            wishlist, isInWishlist, toggleWishlist, clearWishlist
        }}>
            {children}
        </WishlistContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useWishlist = () => {
    return useContext(WishlistContext)
}
