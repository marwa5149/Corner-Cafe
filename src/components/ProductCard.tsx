
import type { Product } from '../types/product'

type ProductCardProps = {
  product: Product
  onViewDetails: (product: Product) => void
}

function ProductCard({ product, onViewDetails }: ProductCardProps) {//from dad
  return (             //1    ,2             ,3          ,4                      ,5       ,6  ,7                 300ms ,8                   9,             
    <article className="group overflow-hidden rounded-3xl border border-[#eadbd2] bg-white p-3 transition duration-300 hover:-translate-y-1 hover:shadow-lg">
                        
      {/* Product Image  ,1        ,2             ,3           ,4                                */} 
      <div className="aspect-[3/3] overflow-hidden rounded-2xl bg-[#eadbd2]">
        <img
          src={product.mainImage}    
          alt={product.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* Product Information */}
      <div className="px-2 pb-2 pt-4">

        <div className="flex justify-between ">
          <h3 className="font-serif text-lg font-bold">
            {product.name}
          </h3>

          <span className=" text-sm font-semibold">
            {product.price}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#806c62]">
          {product.shortDescription}
        </p>

        {/* View Product Button */}
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          className="mt-4 w-full rounded-full bg-[#f9e8dc] px-3 py-3 text-sm font-semibold text-[#43251c] transition hover:bg-[#43251c] hover:text-white"
        >
          View Product →
        </button>

      </div>
    </article>
  )
}

export default ProductCard
