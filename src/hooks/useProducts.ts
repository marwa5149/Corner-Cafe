// hook + api from nada
import { useEffect, useState } from 'react'
import type { Product } from '../types/product'

const API_URL = 'https://6b1b938911ecea21e8b72c6a.mockapi.io/menu'

export function useProducts() {
    const [products, setProducts] = useState<Product[]>([]) // [x,y]=y[product.ts]
    const [loading, setLoading] = useState(true) // msg loading product 

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await fetch(API_URL)//http
                if (!response.ok) {
                    throw new Error('Failed to fetch products')
                }

                //java
                const data: Product[] = await response.json()
                setProducts(data) //cin
            } catch (err) {//error
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    return { products, loading }
}