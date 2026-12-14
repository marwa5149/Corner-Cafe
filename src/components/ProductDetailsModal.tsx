import ProductCard from './ProductCard' //ProductCard.tsx
import { useEffect, useState, useMemo } from 'react' //random
import type { Product } from '../types/product' //product.ts
import { useCart } from '../hooks/useCart'


type ProductDetailsModalProps = {
    product: Product
    products: Product[] // may u like
    onClose: () => void
    onViewDetails: (product: Product) => void
}
function ProductDetailsModal({ //pop
    product,
    products,
    onClose,
    onViewDetails,
}: ProductDetailsModalProps) {
    const images = [
        ...new Set([product.mainImage, ...(product.gallery ?? [])])
    ]
    //roundom 
    const recommendedProducts = useMemo(() => {
        const availableProducts = products.filter(
            (item) => item.id !== product.id // 24-1
        )
        return availableProducts
            .sort(() => Math.random() - 0.5)
            .slice(0, 3) //3 rondom item
    }, [products, product.id])
    const [activeImage, setActiveImage] = useState(product.mainImage)
    const [quantity, setQuantity] = useState(1) //count
    // 1 photo
    useEffect(() => {
        setActiveImage(product.mainImage)
        //count1
    }, [product.mainImage])
    useEffect(() => {
        setQuantity(1)
    }, [product.id])
    const { addToCart } = useCart();
    
    return (
        <div
            onClick={onClose} // out pop --> close
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"    >
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-[#fff1ec] p-5 shadow-2xl sm:p-8">
                {/* btr x  */}
                <button
                    type="button"
                    onClick={onClose}
                    className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#eadbd2] text-xl hover:bg-[#43251c] hover:text-white"
                >
                    x
                </button>

                <div className="grid gap-8 pt-8 md:grid-cols-2">

                    {/* big image ,left */}
                    <div>
                        <div className="group overflow-hidden rounded-3xl border border-[#806c62] ">
                            <img
                                src={activeImage}
                                alt={product.name}
                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                        </div>

                        {/* may y like 3 imag */}
                        <div className="mt-4 flex gap-3">
                            {images.map((image, index) => (

                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => setActiveImage(image)}
                                    className="group h-16 w-16 rounded-xl border bg-white p-1 transition duration-300 hover:-translate-y-1 hover:shadow-lg"                >
                                    <img
                                        src={image}
                                        alt={`${product.name} ${index + 1}`}
                                        className="h-full w-full rounded-lg object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* txt under img 1,2,3,4 */}
                    <div>
                        <h2 className="font-serif text-3xl font-bold">
                            {product.name}
                        </h2>

                        <p className="mt-4 text-xl font-bold">
                            {product.price} ₪
                        </p>

                        <p className="mt-6 text-sm leading-7 text-[#806c62]">
                            {product.fullDescription || product.shortDescription}
                        </p>


                        <p className="mt-3 text-sm italic text-[#9b8175]">
                            {product.tagline}
                        </p>


                        {/* count */}
                        <div className="mt-5 mb-0 flex justify-start">
                            <div className="flex items-center gap-5 rounded-full bg-[#f9e8dc] px-5 py-2">
                                <button
                                    type="button"
                                    onClick={() => setQuantity(quantity - 1)}
                                    disabled={quantity === 1}
                                    className="text-xl font-semibold text-[#43251c] disabled:opacity-30"
                                >
                                    −
                                </button>

                                <span className="min-w-4 text-center font-semibold">
                                    {quantity}
                                </span>

                                <button
                                    type="button"
                                    onClick={() => setQuantity(quantity + 1)}
                                    disabled={quantity === 10}
                                    className="text-xl font-semibold text-[#43251c] disabled:opacity-30"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* btn add card -Nada */}
                        <button
                            type="button"
                            onClick={() => {
                                addToCart(product, quantity)
                                onClose()
                            }}
                            className="mt-4 w-full rounded-full border-[1px] border-[#43251c] bg-white px-6 py-4 text-sm font-semibold text-[#43251c] transition duration-300 hover:bg-[#43251c] hover:text-white"
                        >
                            Add to Cart     {product.price} ₪
                        </button>
                          
                    </div>
                </div>

                {/* u may like 3 img*/}
                <section className="mt-10">
                    <h3 className="mb-5 font-serif text-2xl font-bold">
                        You May Also Like
                    </h3>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {recommendedProducts.map((item) => (
                            <ProductCard
                                key={item.id}
                                product={item}
                                onViewDetails={onViewDetails}
                            />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    )
}

export default ProductDetailsModal