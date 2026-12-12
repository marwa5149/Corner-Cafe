
import ProductCard from './components/ProductCard'
import { useProducts } from './hooks/useProducts'

const categories =
 ['All Items',
  'Hot Coffee',
  'Hot Drinks',
  'Iced Coffee',
  'Fresh Juices',
  'Cold Drinks',
  'Cakes',
  'Desserts',
  'Pastries',]

function App() {
  const { products, loading } = useProducts()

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
          {categories.map((category, index) => (
            <span
              key={category}
              className={`rounded-full px-5 py-2.5 text-sm font-medium ${
                index === 0
                  ? 'bg-[#43251c] text-white'
                  : 'border border-[#eadbd2] bg-white'
              }`}
            >
              {category}
            </span>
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
          
          {!loading &&  products.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={(selectedProduct) =>
                    console.log('Selected:', selectedProduct)
                  }
                />
              ))}
            </div>
          )}

        </section>

      </section>
    </main>
  )
}

export default App
