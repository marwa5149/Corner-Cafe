import { Phone, Clock, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import {
    FaInstagram,
    FaFacebook,
    FaTiktok,
} from "react-icons/fa6";

import cafelogo from "../assets/footerLogo.png";

const linkStyle = `
  transition-colors duration-200
  hover:text-[#A47755]
  focus-visible:outline-2
  focus-visible:outline-[#A47755]
  focus-visible:outline-offset-4
  focus-visible:rounded-sm
`;
const iconStyle = "w-8 h-8 rounded-full bg-[#210b09]/40 flex items-center justify-center hover:bg-white/10 transition-colors";

export default function Footer() {
    return (
        <footer className="bg-[#43251B] text-[#B89A84] px-8 md:px-14 pt-12 pb-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

                {/* col 1 */}
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <img
                            src={cafelogo}
                            alt="Corner Cafe"
                            className="w-12 h-12 object-contain"
                        />
                        <h1 className="text-xl font-semibold text-white">
                            Corner Cafe
                        </h1>
                    </div>

                    <p className="text-sm leading-relaxed max-w-xs">                        A cozy corner dedicated to specialty roasts,
                        artisanal pastries, and moments worth savoring.
                    </p>
                    <div className="flex items-center gap-5 pt-1">
                        <a href="https://www.instagram.com/your-account"
                            className={iconStyle}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram">
                            <FaInstagram size={16} />
                        </a>
                        <a href="https://www.facebook.com/ANajahUni/?locale=ar_AR"
                            className={iconStyle}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook">
                            <FaFacebook size={16} />
                        </a>
                        <a href="https://www.tiktok.com/@anajahuni" className={iconStyle}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="TikTok">
                            <FaTiktok size={16} />
                        </a>
                    </div>
                </div>

                {/* col 2 */}

                <div className="flex flex-col gap-3">
                    <h3 className="text-base font-semibold text-[#FAF6F0]">
                        Quick Navigation
                    </h3>

                    <Link to="/" className={linkStyle}>Home</Link>
                    <Link to="/menu" className={linkStyle}>Menu</Link>
                    <Link to="/contact" className={linkStyle}>Contact Us</Link>
                    <Link to="/privacy-policy" className={linkStyle}>Privacy Policy</Link>
                </div>
                {/* col 3 */}

                <div className="flex flex-col gap-3 text-sm " >
                    <h3 className="text-base font-semibold text-[#FAF6F0]">Ordering & Hours </h3>
                    <p className="leading-relaxed">
                        Order online through our website for pickup &amp; table service.
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                        <Phone className="w-4 h-4 shrink-0" />
                        <span>+1 (555) 234-5678</span>
                    </div>
                    <div className="flex items-start gap-2">
                        <Clock className="w-4 h-4  shrink-0 mt-0.5" />
                        <div className="leading-relaxed">
                            <p>Mon–Sat: 7:00 AM – 9:00 PM</p>
                            <p>Sun: 8:00 AM – 7:00 PM</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="max-w-6xl mx-auto border-t border-white/10 mt-10 pt-5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#B89A84]">
                <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4" />
                    <span>English (US)</span>
                </div>

                <p>© 2026 Corner Cafe.</p>
            </div>
        </footer>
    );
}