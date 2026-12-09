import { Search, ShoppingBag } from "lucide-react";
import cafelogo from "../assets/icon.png";


const linkStyle = `
  transition-colors duration-200
  hover:text-[#A47755]
  focus-visible:outline-2
  focus-visible:outline-[#A47755]
  focus-visible:outline-offset-4
  focus-visible:rounded-sm
`;
const iconStyle = "text-[#603D2B] hover:text-[#A47755] transition-colors duration-200";

export default function Header() {
    return (
        <header className="bg-stone-50 text-[#544744] flex items-center justify-between px-8 py-3 shadow-md h-20">
            <div className="flex items-center  p-2" >
                <img src={cafelogo} alt="Cafe" className="w-25 h-25 object-contain" />
                <h1 className="text-xl font-semibold"> Corner Cafe</h1>
            </div>
            <nav className="flex items-center gap-6">
                <a href="/" className={linkStyle}>Home</a>
                <a href="/menu" className={linkStyle}>Menu</a>
                <a href="/contact" className={linkStyle}>Contact Us</a>

            </nav>

            <div className="flex items-center gap-5 p-2" >
                <button type="button" aria-label="Search">
                    <Search size={22} className={iconStyle} />
                </button>

                <a href="/cart" aria-label="Shopping Cart" className="relative">
                    <ShoppingBag size={22} className={iconStyle} />
                    <span className="absolute -top-3 -right-3 bg-[#f6d6d2] text-[#544744] text-xs w-4 h-4 rounded-full flex items-center justify-center">
                        2
                    </span>
                </a>
            </div>
        </header >
    );
}