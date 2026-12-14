interface Product {
    id: string;
    name: string;
    price: number;
    category: string;
    mainImage: string;
    shortDescription: string;
}

interface ProductCardProps {
    product: Product;
}

function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="bg-white rounded-2xl p-3">
            <div className="relative">
                <img
                    src={product.mainImage}
                    alt={product.name}
                    className="w-full h-48 object-cover rounded-xl"
                />
                <span className="absolute top-2 left-2 bg-[#FFF8F5] rounded-full px-3 py-1 text-xs font-['DM_Sans'] text-[#5A3C2A]">
                    {product.category}
                </span>

            </div>

            <div className="flex justify-between items-start mt-3 gap-2">
                <h3 className="font-['Playfair_Display'] text-lg text-[#43251B]">
                    {product.name}</h3>
                <span className="font-['Playfair_Display'] font-bold text-[#43251B]">
                    ₪{product.price}</span>
            </div>

            <p className="font-['DM_Sans'] text-sm text-[#5A3C2A] mt-1 line-clamp-2">
                {product.shortDescription}
            </p>

            <button className="transition-all delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-[#F5BDBB] shadow-md w-full mt-4 bg-[#FAD1D0] rounded-full py-2 text-sm font-['DM_Sans'] text-[#43251B]">
                View Product
            </button>

        </div>
    );
}

export default ProductCard;