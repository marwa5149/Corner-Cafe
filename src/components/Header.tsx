import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router";

import cafelogo from "../assets/icon.png";
import { useState } from "react";
import { useCart } from "../hooks/useCart";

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
    const [searchOpen, setSearchOpen] = useState(false);
    const [userSeacrh, setUserSearch] = useState("");
    const { cart } = useCart();
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    );
    const navigate = useNavigate();
    return (
        <header className="sticky top-0 bg-[#FFF8F5] text-[#544744]  shadow-md ">

            <div className="flex items-center justify-between px-4 md:px-8 py-3 md:h-25">
                <Link
                    to="/" className="flex items-center  p-2" >
                    <img src={cafelogo} alt="Cafe" className="w-16 h-16 md:w-24 md:h-24 object-contain" />
                    {!searchOpen && <h1 className=" text-base md:text-xl font-semibold "> Corner Cafe</h1>}
                </Link>
                <nav className="hidden md:flex items-center gap-6">
                    <Link to="/" className={linkStyle}>Home</Link>
                    <Link to="/menu" className={linkStyle}>Menu</Link>
                    <Link to="/contact" className={linkStyle}>Contact Us</Link>

                </nav>




                <div className="flex items-center gap-5 p-2" >
                    <div className="flex items-center">

                        {!searchOpen && <button type="button" className="md:hidden"
                            aria-label={menuOpen ? "Close menu" : "Open menu"}
                            onClick={() => setMenuOpen(!menuOpen)}>
                            {menuOpen ? <X size={22} className={iconStyle} /> :
                                <Menu size={22} className={iconStyle} />}
                        </button>}
                        {searchOpen &&
                            <input value={userSeacrh}
                                onChange={(e) => setUserSearch(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        if (userSeacrh.trim()) {
                                            navigate(`/menu?search=${encodeURIComponent(userSeacrh)}`);
                                        } else {
                                            navigate("/menu");
                                        }

                                        setSearchOpen(false);
                                    }
                                }}
                                className="border-2 border-[#FFF1E7] px-3 py-1 rounded-2xl" type="text">
                            </input>}
                    </div>
                    <button type="button" aria-label="Search"
                        onClick={() => setSearchOpen(!searchOpen)}>
                        {searchOpen ? <X size={22} className={iconStyle} /> :
                            <Search size={22} className={iconStyle} />
                        }
                    </button>

                    <Link to="/cart" aria-label="Shopping Cart" className="relative">
                        <ShoppingBag size={22} className={iconStyle} />
                        {cartCount > 0 && <span className="absolute -top-4 -right-3 bg-[#43251C] text-sm rounded-full  text-white w-5 h-5 text-center  ">
                            {cartCount}
                        </span>}
                    </Link>
                </div>
            </div>

            {
                menuOpen &&
                <nav className="md:hidden flex flex-col gap-4 px-6 py-4 items-center border-t border-[#E8DED5]">
                    <Link to="/" className={linkStyle} onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/menu" className={linkStyle} onClick={() => setMenuOpen(false)}>Menu</Link>
                    <Link to="/contact" className={linkStyle} onClick={() => setMenuOpen(false)}>Contact Us</Link>

                </nav>
            }

        </header >
    );
}