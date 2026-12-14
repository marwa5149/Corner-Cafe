
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import cafeImage from "../assets/cafe.png";
import homeImage from "../assets/home.png";
import ccImage from "../assets/cc.png";
import { Link } from "react-router";
import ProductDetailsModal from "../components/ProductDetailsModal";
import type { Product } from "../types/product";

function Home() {
    const [products, setProducts] = useState<Product[]>([]);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    useEffect(() => {
        async function getProducts() {
            try {
                const response = await fetch(
                    "https://6b1b938911ecea21e8b72c6a.mockapi.io/menu"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data: Product[] = await response.json();
                setProducts(data);
            } catch (error) {
                console.error("Error fetching products:", error);
            }
        }

        getProducts();
    }, []);

    return (
        <>
            {/* Hero Section */}
            <section className="bg-[#FFF8F5] pt-24 flow-root">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-4 mx-auto mb-8 max-w-5xl">

                    <div className="mx-1 w-full min-w-0">
                        <div className="mb-5 bg-[#F8E4D6] flex items-center gap-1.5 rounded-full w-full max-w-[340px] px-2 py-1 text-xs">
                            <img
                                className="h-3 w-3 shrink-0"
                                src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jb2ZmZWUgcHJldmlldy1pY29uIj48cGF0aCBkPSJNMTAgMnYyIi8+PHBhdGggZD0iTTE0IDJ2MiIvPjxwYXRoIGQ9Ik0xNiA4YTEgMSAwIDAgMSAxIDF2OGE0IDQgMCAwIDEtNCA0SDdhNCA0IDAgMCAxLTQtNFY5YTEgMSAwIDAgMSAxLTFoMTRhNCA0IDAgMSAxIDAgOGgtMSIvPjxwYXRoIGQ9Ik02IDJ2MiIvPjwvc3ZnPg=="
                            />
                            <p>EST. 2021 • SPECIALTY COFFEE & ARTISANAL DESSERTS</p>
                        </div>

                        <h1 className="mb-4 text-4xl sm:text-5xl font-['Playfair_Display'] text-[#43251B]">
                            Sweet Moments <br />
                            Start Here.
                        </h1>

                        <p className="font-['DM_Sans'] text-[#5A3C2A]">
                            Corner Cafe is your neighborhood sanctuary for handcrafted
                            <br className="hidden md:block" />
                            espresso, slow-steeped refreshments, and freshly baked French
                            <br className="hidden md:block" />
                            and artisan desserts crafted with love every morning.
                        </p>

                        <div>
                            <Link
                                to="/menu"
                                className="mt-5 font-['DM_Sans'] font-semibold flex items-center justify-center bg-[#43251B] text-white w-48 gap-2 p-1 rounded-full shadow-lg transition-all delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-[#5A3C2A]"
                            >
                                Explore Our Menu
                                <img
                                    className="w-5 h-5"
                                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS11dGVuc2lscy1jcm9zc2VkIHByZXZpZXctaWNvbiI+PHBhdGggZD0ibTE2IDItMi4zIDIuM2EzIDMgMCAwIDAgMCA0LjJsMS44IDEuOGEzIDMgMCAwIDAgNC4yIDBMMjIgOCIvPjxwYXRoIGQ9Ik0xNSAxNSAzLjMgMy4zYTQuMiA0LjIgMCAwIDAgMCA2bDcuMyA3LjNjLjcuNyAyIC43IDIuOCAwTDE1IDE1Wm0wIDAgNyA3Ii8+PHBhdGggZD0ibTIuMSAyMS44IDYuNC02LjMiLz48cGF0aCBkPSJtMTkgNS03IDciLz48L3N2Zz4="
                                />
                            </Link>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                            <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs">
                                <img
                                    className="w-3 h-3"
                                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jb2ZmZWUgcHJldmlldy1pY29uIj48cGF0aCBkPSJNMTAgMnYyIi8+PHBhdGggZD0iTTE0IDJ2MiIvPjxwYXRoIGQ9Ik0xNiA4YTEgMSAwIDAgMSAxIDF2OGE0IDQgMCAwIDEtNCA0SDdhNCA0IDAgMCAxLTQtNFY5YTEgMSAwIDAgMSAxLTFoMTRhNCA0IDAgMSAxIDAgOGgtMSIvPjxwYXRoIGQ9Ik02IDJ2MiIvPjwvc3ZnPg=="
                                />
                                <p>100% Arabica Beans</p>
                            </div>

                            <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs">
                                <img
                                    className="w-3 h-3"
                                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jcm9pc3NhbnQgcHJldmlldy1pY29uIj48cGF0aCBkPSJNMTAuMiAxOEg0Ljc3NGExLjUgMS41IDAgMCAxLTEuMzUyLS45NyAxMSAxMSAwIDAgMSAuMTMyLTYuNDg3Ii8+PHBhdGggZD0iTTE4IDEwLjJWNC43NzRhMS41IDEuNSAwIDAgMC0uOTctMS4zNTIgMTEgMTEgMCAwIDAtNi40ODYuMTMyIi8+PHBhdGggZD0iTTE4IDVhNCAzIDAgMCAxIDQgMyAyIDIgMCAwIDEtMiAyIDEwIDEwIDAgMCAwLTUuMTM5IDEuNDIiLz48cGF0aCBkPSJNNSAxOGEzIDQgMCAwIDAgMyA0IDIgMiAwIDAgMCAyLTIgMTAgMTAgMCAwIDEgMS40Mi01LjE0Ii8+PHBhdGggZD0iTTguNzA5IDIuNTU0YTEwIDEwIDAgMCAwLTYuMTU1IDYuMTU1IDEuNSAxLjUgMCAwIDAgLjY3NiAxLjYyNmw5LjgwNyA1LjQyYTIgMiAwIDAgMCAyLjcxOC0yLjcxOGwtNS40Mi05LjgwN2ExLjUgMS41IDAgMCAwLTEuNjI2LS42NzYiLz48L3N2Zz4="
                                />
                                <p>Fresh Daily Bakes</p>
                            </div>

                            <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs">
                               <img
                                 className="h-3 w-3"
                                   src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAwMDAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcm1jaGFpciBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik0xOSA5VjZhMiAyIDAgMCAwLTItMkg3YTIgMiAwIDAgMC0yIDJ2MyIvPjxwYXRoIGQ9Ik0zIDE2YTIgMiAwIDAgMCAyIDJoMTRhMiAyIDAgMCAwIDItMnYtNWEyIDIgMCAwIDAtNCAwdjEuNWEuNS41IDAgMCAxLS41LjVoLTlhLjUuNSAwIDAgMS0uNS0uNVYxMWEyIDIgMCAwIDAtNCAweiIvPjxwYXRoIGQ9Ik01IDE4djIiLz48cGF0aCBkPSJNMTkgMTh2MiIvPjwvc3ZnPg=="
                                     alt="Icon"
                                   />
                                <p>Cozy Seating</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-2 bg-[#F8E4D6] rounded-xl mx-1 w-full max-w-[360px] mb-6 md:mb-12">
                        <img
                            src={homeImage}
                            alt="Corner Cafe"
                            className="rounded-xl w-full h-auto md:h-[400px] object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="bg-[#FFF1E8] p-4 sm:p-8">
                <div className="mt-8 px-2 sm:px-8 lg:pl-10 flex flex-col lg:flex-row justify-between gap-8 w-full">

                    <div className="flex flex-col gap-4 p-5 bg-white rounded-2xl w-full max-w-[420px] shadow-md mx-auto lg:mx-0">
                        <img
                            className="w-full rounded-xl"
                            src={cafeImage}
                            alt="Corner Cafe"
                        />

                        <div className="flex items-center gap-3 px-4 py-3 bg-[#FFF1E8] rounded-full">
                           <img
                              className="h-6 w-6 shrink-0"
                              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNiOGIwYjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jbG9jay0xMCBwcmV2aWV3LWljb24iPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTEyIDZ2NmwtNC0yIi8+PC9zdmc+"
                              alt="Clock"
                            />
                            <h5 className="text-base font-['DM_Sans'] text-[#8a8383]">
                                “Where the rush pauses, and the genuine flavor takes time to unfold.”
                            </h5>
                        </div>
                    </div>

                    <div className="mt-4 lg:ml-10 mr-auto w-full min-w-0">
                        <h3 className="text-lg font-['DM_Sans'] text-[#5A3C2A]">
                            Our Story & Passion
                        </h3>

                        <h1 className="pb-5 text-3xl sm:text-4xl font-['Playfair_Display'] text-[#43251B]">
                            A Little Corner of Happiness
                        </h1>

                        <p className="font-['DM_Sans'] text-[#5A3C2A]">
                            Nestled on the sunlit avenue corner, we created Corner Cafe to be an escape from
                            <br className="hidden md:block" />
                            the city rush. Every cup is brewed from ethically sourced single-origin beans, paired
                            <br className="hidden md:block" />
                            with decadent pastries baked fresh at dawn. Whether you're catching up with
                            <br className="hidden md:block" />
                            friends, diving into a favorite book, or picking up your morning ritual, our warm
                            <br className="hidden md:block" />
                            corner welcomes you like home.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
                            <div className="flex flex-col items-center h-20 w-full pt-3 justify-center bg-white rounded-2xl">
                                <h1 className="mb-2 text-3xl font-['Playfair_Display'] text-[#43251B]">15+</h1>
                                <p className="pb-2 text-sm font-['DM_Sans'] text-[#5A3C2A] text-center">
                                    Artisanal Beverage Recipes
                                </p>
                            </div>

                            <div className="flex flex-col items-center h-20 w-full pt-3 justify-center bg-white rounded-2xl">
                                <h1 className="mb-2 text-3xl font-['Playfair_Display'] text-[#43251B]">100%</h1>
                                <p className="pb-2 text-sm font-['DM_Sans'] text-[#5A3C2A] text-center">
                                    Ethically Sourced Coffee
                                </p>
                            </div>

                            <div className="flex flex-col items-center h-20 w-full pt-3 justify-center bg-white rounded-2xl">
                                <h1 className="mb-2 text-3xl font-['Playfair_Display'] text-[#43251B]">Fresh</h1>
                                <p className="pb-2 text-sm font-['DM_Sans'] text-[#5A3C2A] text-center">
                                    Baked Daily at 6:00 AM
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bestsellers Section */}
            <section className="bg-[#FFF8F5] p-4 sm:p-8">
                <div className="w-full flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5">

                    <div className="pl-2 sm:pl-8 pt-10">
                        <h3 className="text-lg font-['DM_Sans'] text-[#5A3C2A]">
                            Handcrafted Favorites
                        </h3>

                        <h1 className="pb-5 text-3xl sm:text-4xl font-['Playfair_Display'] text-[#43251B]">
                            Our Bestsellers
                        </h1>

                        <p className="font-['DM_Sans'] text-[#5A3C2A]">
                            Customer-cherished classics prepared freshly upon order with
                            <br className="hidden md:block" />
                            premium ingredients.
                        </p>
                    </div>

                    <div>
                        <Link
                            to="/menu"
                            className="transition-all delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-[#F0D2BD] shadow-md flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-['DM_Sans'] bg-[#F8E4D6] rounded-full text-[#43251B]"
                        >
                            View Full Menu
                            <img
                             className="w-4 h-4"
                           src="data:image/svg+xml;base64..."
    
                           />
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8 px-2 sm:px-8">
                    {products
                        .filter((product) => ["1", "8", "21", "12"].includes(product.id))
                        .map((product) => (
                            <ProductCard
                                key={product.id}
                                product={product}
                                onViewDetails={(product) => setSelectedProduct(product)}
                            />
                        ))}
                </div>
            </section>

        
            <section className="pt-8 bg-[#FFF8F5]">
                <div className="max-w-5xl mx-auto bg-[#F8E4D6] rounded-[40px] px-4 sm:px-8 lg:px-12 py-8 sm:py-12">

                    <div className="text-center">
                        <p className="text-xs tracking-widest font-semibold font-['DM_Sans'] text-[#6B5148]">
                            THE CORNER PROMISE
                        </p>

                        <h2 className="mt-1 text-3xl sm:text-4xl font-['Playfair_Display'] text-[#43251B]">
                            Crafted with Purpose
                        </h2>

                        <p className="mt-2 text-sm font-['DM_Sans'] text-[#5A3C2A]">
                            From the first bean measured to the warm smile when we hand you your cup.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">

                        <div className="flex flex-col items-center gap-2 px-6 py-6 text-center bg-white rounded-2xl shadow-sm">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#FFD6D4]">
                               <img
                                 className="w-5 h-5"
                                src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNiOGIwYjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jb29raW5nLXBvdCBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik0yIDEyaDIwIi8+PHBhdGggZD0iTTIwIDEydjhhMiAyIDAgMCAxLTIgMkg2YTIgMiAwIDAgMS0yLTJ2LTgiLz48cGF0aCBkPSJtNCA4IDE2LTQiLz48cGF0aCBkPSJtOC44NiA2Ljc4LS40NS0xLjgxYTIgMiAwIDAgMSAxLjQ1LTIuNDNsMS45NC0uNDhhMiAyIDAgMCAxIDIuNDMgMS40NmwuNDUgMS44Ii8+PC9zdmc+"
                                alt="Freshly Prepared"
                                 />
                            </div>

                            <h3 className="text-lg font-semibold font-['DM_Sans'] text-[#43251B]">
                                Freshly Prepared
                            </h3>

                            <p className="text-xs leading-relaxed font-['DM_Sans'] text-[#5A3C2A]">
                                Every drink is crafted to order by trained baristas using freshly ground beans.
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-2 px-6 py-6 text-center bg-white rounded-2xl shadow-sm">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#FFD6D4]">
                               <img
                                    className="w-5 h-5"
                                  src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNiOGIwYjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1sZWFmIHByZXZpZXctaWNvbiI+PHBhdGggZD0iTTExIDIwYTEwIDEwIDAgMCAwIDEwLTEwIDI1LjkgMjUuOSAwIDAgMC0xLjA0LTcuMjgxIDEgMSAwIDAgMC0xLjc1NS0uMzI1QzE1LjgzMyA1LjUgMTMgNS41IDkuOCA2LjFBNyA3IDAgMCAwIDExIDIwIi8+PHBhdGggZD0iTTIgMjFhNSA1IDAgMCAxIDIuOTExLTQuNTQ0QzcuNjEzIDE1LjIxMiA4LjM1MSAxNS4yNCAxMSAxMyIvPjwvc3ZnPg=="
                                alt="Quality Ingredients"
                           />
                            </div>

                            <h3 className="text-lg font-semibold font-['DM_Sans'] text-[#43251B]">
                                Quality Ingredients
                            </h3>

                            <p className="text-xs leading-relaxed font-['DM_Sans'] text-[#5A3C2A]">
                                Organic dairy, plant-based alternatives, and locally sourced seasonal fruits.
                            </p>
                        </div>

                        <div className="flex flex-col items-center gap-2 px-6 py-6 text-center bg-white rounded-2xl shadow-sm sm:col-span-2 lg:col-span-1">
                            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-[#FFD6D4]">
                                <img
                                    className="w-5 h-5"
                                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNiOGIwYjAiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1oZWFydCBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik0yIDkuNWE1LjUgNS41IDAgMCAxIDkuNTkxLTMuNjc2LjU2LjU2IDAgMCAwIC44MTggMEE1LjQ5IDUuNDkgMCAwIDEgMjIgOS41YzAgMi4yOS0xLjUgNC0zIDUuNWwtNS40OTIgNS4zMTNhMiAyIDAgMCAxLTMgLjAxOUw1IDE1Yy0xLjUtMS41LTMtMy4yLTMtNS41Ii8+PC9zdmc+"
                                    alt="Made with Care"
                                />
                            </div>

                            <h3 className="text-lg font-semibold font-['DM_Sans'] text-[#43251B]">
                                Made with Care
                            </h3>

                            <p className="text-xs leading-relaxed font-['DM_Sans'] text-[#5A3C2A]">
                                Thoughtfully designed spaces, warm smiles, and recipes perfected through taste.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* Visit Us Section */}
            <section className="pb-20 pt-10 bg-[#FFF8F5]">
                <div className="flex flex-col md:flex-row gap-6 max-w-5xl mx-auto bg-[#F8E4D6] rounded-[40px] px-4 sm:px-8 lg:px-12 py-8">

                    <div className="w-full min-w-0">
                        <div className="pl-3 pt-3">
                            <h3 className="text-lg font-['DM_Sans'] text-[#5A3C2A]">
                                Visit Us Downtown
                            </h3>

                            <h1 className="pb-5 text-3xl sm:text-4xl font-['Playfair_Display'] text-[#43251B]">
                                Come Say Hello
                            </h1>

                            <p className="font-['DM_Sans'] text-[#5A3C2A]">
                                We would love to welcome you. Drop by for a morning brew or an
                                <br className="hidden md:block" />
                                afternoon slice of cake in our bright, peaceful reading nooks.
                            </p>
                        </div>

                        <div className="pt-6">
                            <div className="mb-4 w-full max-w-[480px] pl-4 py-2 flex items-center gap-3 bg-white rounded-full">
                                <img
                                    className="h-4 w-4 shrink-0"
                                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1tYXAtcGluIHByZXZpZXctaWNvbiI+PHBhdGggZD0iTTIwIDEwYzAgNC45OTMtNS41MzkgMTAuMTkzLTcuMzk5IDExLjc5OWExIDEgMCAwIDEtMS4yMDIgMEM5LjUzOSAyMC4xOTMgNCAxNC45OTMgNCAxMGE4IDggMCAwIDEgMTYgMCIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTAiIHI9IjMiLz48L3N2Zz4="
                                    alt="Location"
                                />
                                <h5 className="text-sm font-['DM_Sans'] text-[#43251B]">
                                    124 Maplewood Avenue, Corner Block, Downtown
                                </h5>
                            </div>

                            <div className="mb-4 w-full max-w-[480px] pl-4 py-2 flex items-center gap-3 bg-white rounded-full">
                                <img
                                    className="h-4 w-4 shrink-0"
                                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1waG9uZSBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik0xMy44MzIgMTYuNTY4YTEgMSAwIDAgMCAxLjIxMy0uMzAzbC4zNTUtLjQ2NUEyIDIgMCAwIDEgMTcgMTVoM2EyIDIgMCAwIDEgMiAydjNhMiAyIDAgMCAxLTIgMkExOCAxOCAwIDAgMSAyIDRhMiAyIDAgMCAxIDItMmgzYTIgMiAwIDAgMSAyIDJ2M2EyIDIgMCAwIDEtLjggMS42bC0uNDY4LjM1MWExIDEgMCAwIDAtLjI5MiAxLjIzMyAxNCAxNCAwIDAgMCA2LjM5MiA2LjM4NCIvPjwvc3ZnPg=="
                                    alt="Phone"
                                />
                                <h5 className="text-sm font-['DM_Sans'] text-[#43251B]">
                                    (555) 234-5678
                                </h5>
                            </div>

                            <div className="mb-4 w-full max-w-[480px] pl-4 py-2 flex items-center gap-3 bg-white rounded-full">
                                <img
                                    className="h-4 w-4 shrink-0"
                                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jbG9jayBwcmV2aWV3LWljb24iPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTEyIDZ2Nmw0IDIiLz48L3N2Zz4="
                                    alt="Opening Hours"
                                />
                                <h5 className="text-sm font-['DM_Sans'] text-[#43251B]">
                                    Saturday - Tgursday, 8:00 AM - 10:00 PM
                                </h5>
                            </div>
                        </div>
                    </div>

                    <div className="w-full md:w-1/2 md:pl-8">
                        <img
                            className="w-full h-auto md:h-[240px] object-cover rounded-xl"
                            src={ccImage}
                            alt="Corner Cafe"
                        />
                    </div>

                </div>
            </section>

            {selectedProduct && (
                <ProductDetailsModal
                    product={selectedProduct}
                    products={products}
                    onClose={() => setSelectedProduct(null)}
                    onViewDetails={(product) => setSelectedProduct(product)}
                />
            )}
        </>
    );
}

export default Home;
