//Menu
import ProductCard from '../components/ProductCard'
import { useProducts } from '../hooks/useProducts'
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductDetailsModal from '../components/ProductDetailsModal'
import type { Product } from '../types/product'

const categories =
    ['All Items',
        'Fresh Juices',

        'Iced Coffee',

        'Hot Coffee',
        'Cakes',
        'Desserts',
        'Pastries',]

function Menu() {
    const { products, loading } = useProducts()
    {/*Nada start*/ }
    const [searchParams] = useSearchParams()
    const searchTerm = searchParams.get('search') || ''
    {/*Nada End-*/ }

    const [selectedCategory, setSelectedCategory] = useState('All Items')
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
    {/*ندى: غيرت الكود من 
    const filteredProducts =
    selectedCategory === 'All Items'
        ? products
        : products.filter(
            (product) => product.category === selectedCategory
        ) 
            الى */ }

    const filteredProducts = products.filter((product) =>
        (selectedCategory === 'All Items' || product.category === selectedCategory)
        &&
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <main className="min-h-screen bg-[#fff8f4] text-[#43251c]">
            <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">

                {/* Menu Heading */}
                <div className="mb-10">
                    <p className="mb-3 text-xs font-semibold text-[#9b8175]">
                        C O R N E R C A F E  /  M E N U
                    </p>

                    <h1 className="font-serif text-4xl font-bold sm:text-5xl">
                        Our Menu
                    </h1>

                    <p className="mt-3 max-w-2xl text-sm text-[#806c62]">
                        Explore our specialty coffee, refreshing drinks,
                        and freshly prepared treats.
                    </p>
                </div>

                {/* Categories */}

                <div className="flex flex-wrap gap-3">
                    {categories.map((category) => (
                        <button
                            key={category}

                            onClick={() => setSelectedCategory(category)}
                            className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${selectedCategory === category
                                ? 'bg-[#43251c] text-white'
                                : 'border border-[#eadbd2] bg-white text-[#43251c] hover:bg-[#f8e8dc]'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Products */}
                <section className="mt-12">

                    <div className="mb-7 flex items-center justify-between">
                        <h2 className="font-serif text-3xl font-bold">
                            Our Products
                        </h2>
                    </div>

                    {loading && (
                        <p className="py-12 text-center">
                            Loading products...
                        </p>
                    )}

                    {!loading && filteredProducts.length > 0 && (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {filteredProducts.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    onViewDetails={(product) => setSelectedProduct(product)}
                                />
                            ))}
                        </div>
                    )}
                    {/* Nada start */}
                    {!loading && filteredProducts.length === 0 && (
                        <p className="py-12 text-center text-[#806c62]">
                            No products found.
                        </p>
                    )}
                    {/* Nada End */}

                </section>

            </section>
            {selectedProduct && (
                <ProductDetailsModal
                    product={selectedProduct}
                    products={products}
                    onClose={() => setSelectedProduct(null)}
                    onViewDetails={(product) => setSelectedProduct(product)}
                />
            )}
        </main>
    )
}

export default Menu