import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

import cafelogo from "../assets/icon.png";
import { useState } from "react";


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
    const [menuOpen, setMenuOpen] = useState(false);
    return (
        <header className="bg-stone-50 text-[#544744]  shadow-md ">

            <div className="flex items-center justify-between px-4 md:px-8 py-3 md:h-25">
                <div className="flex items-center  p-2" >
                    <img src={cafelogo} alt="Cafe" className="w-16 h-16 md:w-24 md:h-24 object-contain" />
                    <h1 className=" text-base md:text-xl font-semibold "> Corner Cafe</h1>
                </div>
                <nav className="hidden md:flex items-center gap-6">
                    <Link to="/" className={linkStyle}>Home</Link>
                    <Link to="/menu" className={linkStyle}>Menu</Link>
                    <Link to="/contact" className={linkStyle}>Contact Us</Link>

                </nav>




                <div className="flex items-center gap-5 p-2" >

                    <button type="button" className="md:hidden"
                        aria-label={menuOpen ? "Close menu" : "Open menu"}
                        onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <X size={22} className={iconStyle} /> :
                            <Menu size={22} className={iconStyle} />}
                    </button>

                    <button type="button" aria-label="Search">
                        <Search size={22} className={iconStyle} />
                    </button>

                    <Link to="/cart" aria-label="Shopping Cart" className="relative">
                        <ShoppingBag size={22} className={iconStyle} />
                        <span className="absolute -top-3 -right-3 ...">
                            2
                        </span>
                    </Link>
                </div>
            </div>
            {menuOpen &&
                <nav className="md:hidden flex flex-col gap-4 px-6 py-4 items-center border-t border-[#E8DED5]">
                    <Link to="/" className={linkStyle} onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/menu" className={linkStyle} onClick={() => setMenuOpen(false)}>Menu</Link>
                    <Link to="/contact" className={linkStyle} onClick={() => setMenuOpen(false)}>Contact Us</Link>

                </nav>
            }

        </header >
    );
}