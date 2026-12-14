import { Link } from "react-router-dom";
import { BadgeCheck, Armchair, ClockCheck, Coffee, Store, Trash, TextPen, NotepadText, CircleExclamationPoint, ArrowRight, ShoppingCart, LockKeyhole } from "lucide-react"
import CartItem from "../components/CartItem";

import { useCart } from "../hooks/useCart";
const linkStyle = `
  transition-colors duration-200
  hover:text-[#A47755]
  focus-visible:outline-2
  focus-visible:outline-[#A47755]
  focus-visible:outline-offset-4
  focus-visible:rounded-sm
font-bold
text-[#544744]
`;
const buttonClass = `bg-[#43251C] text-white p-4 self-center rounded-4xl mt-6 w-full flex justify-center gap-2 transition-colors duration-200
                               hover:bg-[#A47755]
                             focus-visible:outline-2
                            focus-visible:outline-[#A47755]
                              focus-visible:outline-offset-4
                              focus-visible:rounded-sm 
                              max-w-xs
                              mx-auto`

export default function Cart() {
    const { cart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart } = useCart();
    const Price = cart.reduce(
        (total, item) => total + Number(item.price) * item.quantity, 0
    );
    return (

        <section>
            <article className="w-full max-w-6xl mx-auto px-4 md:px-6 py-10 ">
                <div className="flex items-center gap-4">
                    <Link to="/" className={linkStyle} >Home</Link>
                    <span className="font-bold text-[#544744]  "> &gt; </span>
                    <span className="font-bold text-[#544744]  ">  Cart</span>

                </div>

                <div className={`grid grid-cols-1 ${cart.length === 0
                    ? "md:grid-cols-1"
                    : "md:grid-cols-[2fr_1fr]"
                    } gap-10 text-[#43251C]`}>
                    <div>
                        <div className="space-y-2">

                            <h1 className="font-['Playfair_Display'] font-bold text-4xl md:text-5xl pt-6 pb-2">Your Shopping Cart</h1>
                            <p className="text-[#43251C]">Review your selections before we begin grinding and warming your order.</p>
                        </div>


                        <div className="bg-white p-5 rounded-3xl mt-4" >
                            <div className="font-bold flex justify-between pb-2 border-b-2 border-[#A47755]/10 ">
                                <span >Selected Treats</span>
                                <button className={"flex transition-colors duration-200 hover:text-[#A47755] text-sm font-medium"}
                                    onClick={clearCart}>
                                    <Trash size={18} />
                                    <span> Clear Entire Cart</span>
                                </button>
                            </div>
                            {cart.map((item) => (
                                <CartItem
                                    key={item.id}
                                    name={item.name}
                                    price={Number(item.price)}
                                    quantity={item.quantity}
                                    pic={item.mainImage}
                                    tags={[item.category]}
                                    onRemove={() => { removeFromCart(item.id) }}
                                    onIncrease={() => increaseQuantity(item.id)}
                                    onDecrease={() => decreaseQuantity(item.id)}

                                />
                            ))}
                            {cart.length === 0 && <>
                                <div className="font-bold pb-4 border-b-2 border-[#A47755]/10 text-center items-center mt-5">
                                    <ShoppingCart size={40} className="mx-auto mb-2" />
                                    <p>YOUR CART IS EMPTY </p>
                                    <Link to="/menu" className={buttonClass} >Shop now</Link>
                                </div>
                            </>

                            }
                        </div>

                        <div className="bg-[#FFF1E8] p-5 rounded-3xl mt-4">
                            <div className="flex gap-2">
                                <TextPen className="translate-y-[3px]" />
                                <h2 className="font-['Playfair_Display'] font-bold text-2xl ">Notes for the Barista</h2>
                            </div>
                            <span>Specify dietary requests, napkin counts, or specific milk temperature.</span>
                            <textarea
                                placeholder="e.g. Extra hot milk please, and separate bags for pastries..."
                                className="w-full h-32 p-4 rounded-xl resize-y bg-white"
                            />
                        </div>
                    </div>
                    {cart.length !== 0 && < div >
                        <div className="flex gap-2 px-4 py-1 rounded-full bg-[#F2DFCF] text-[#43251C] text-sm justify-self-end">
                            <Store size={18}></Store>
                            <span>Free in-store pickup • Ready in 10-15 mins</span>
                        </div>
                        <div className="w-full shadow-md p-4  mt-5  rounded-3xl bg-[#F2DFCF] text-[#43251C] text-sm justify-self-end">
                            <div className="flex justify-between pb-4">
                                <h1 className="font-['Playfair_Display'] font-semibold text-xl md:text-2xl">Order Summary</h1>
                                <NotepadText size={20} className="translate-y-[3px]" />
                            </div>
                            <div className="flex justify-between pb-2">
                                <span>Items Subtotal:</span>

                                <span className="flex">  ₪ {Price.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between pb-2  border-b-2  border-[#A47755]/10">

                                <span className="flex gap-2">Cafe Pickup   <CircleExclamationPoint size={15} className="translate-y-[5px]" /></span>
                                <span>FREE</span>

                            </div>
                            <div className="pt-8 flex justify-between">
                                <div>
                                    <h3 className="font-['Playfair_Display'] font-bold text-xl md:text-2xl"> Estimated Total</h3>
                                    <span className="text-xs">Includes taxes & discounts</span>
                                </div>
                                <span className="flex text-2xl font-bold">  ₪{Price.toFixed(2)}</span>

                            </div>
                            <Link to="/Checkout" className={buttonClass}>Proceed to Checkout<ArrowRight /> </Link>
                            <span className="flex justify-center mt-1 border-b-2 pb-6 border-[#43251C]/10"> <LockKeyhole size={14} className="translate-y-[3px]" />Encrypted payment at pickup or mobile checkout</span>
                            <span className="flex ml-2 mt-2 gap-2"><Coffee size={15} className="translate-y-[3px]" />Prepared fresh upon arrival for best warmth </span>
                            <span className="flex ml-2 gap-2"><ClockCheck size={15} className="translate-y-[3px]" />Ready in approximately 10-15 minutes</span>
                            <span className="flex ml-2 mb-5 gap-2"><BadgeCheck size={15} className="translate-y-[3px]" />100% fair trade organically sourced beans </span>

                        </div>
                        <div className="mt-5 p-6 w-full gap-2 px-4 py-1 flex rounded-3xl bg-[#F2DFCF] text-[#43251C] text-sm justify-self-end">
                            <Armchair size={28} className="p-1 bg-[#FBD3D1] rounded-full self-center" />
                            <div>
                                <h6 className="font-bold font-['Playfair_Display']">Cafe Seating Status</h6>
                                <span>Quiet study tables and sunlit counter seating available right now.</span>
                            </div>
                        </div>
                    </div>}
                </div>

            </article>


        </section >
    );
}