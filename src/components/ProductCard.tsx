
import type { Product } from '../types/product'

type ProductCardProps = {
    product: Product
    onViewDetails: (product: Product) => void
}

function ProductCard({ product, onViewDetails }: ProductCardProps) {//from dad
    return (             //1    ,2             ,3          ,4                      ,5       ,6  ,7                 300ms ,8                   9,             
        <article className="group overflow-hidden rounded-3xl border border-[#eadbd2] bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lg  flex h-full flex-col">

            {/* imag in square1     ,1        ,2             ,3           ,4                                */}
            <div className="aspect-[3/3] overflow-hidden rounded-2xl bg-[#eadbd2]">
                <img
                    src={product.mainImage}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
            </div>

            {/* txt undr imag1 */}
            <div className="px-2 pb-2 pt-4 flex flex-1 flex-col">

                <div className="flex min-h-14 items-start justify-between gap-2">
                    <h3 className="min-w-0 flex-1 line-clamp-2 font-serif text-lg font-bold leading-7">
                        {product.name}
                    </h3>

                    <span className="shrink-0 whitespace-nowrap text-sm font-semibold">
                        {product.price} ₪
                    </span>
                </div>

                <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#806c62]">
                    {product.shortDescription}
                </p>

                {/* btn al viw */}
                <button
                    type="button"
                    onClick={() => onViewDetails(product)}
                    className="mt-auto w-full rounded-full bg-[#f9e8dc] px-3 py-3 text-sm font-semibold text-[#43251c] transition hover:bg-[#43251c] hover:text-white"
                >
                    View Product
                </button>

            </div>
        </article>
    )
}

export default ProductCard
