import { Link, Navigate, useNavigate } from "react-router";
import { useState, type FormEvent } from "react";
import { useCart } from "../hooks/useCart";

function Checkout() {
  const [fulfillment, setFulfillment] = useState("pickup");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const { cart, clearCart} = useCart();
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOrderPlaced(true);
    clearCart();
    navigate("/confirmation");
  };

  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  const deliveryFee = fulfillment === "delivery" ? 10 : 0;
  const total = subtotal + deliveryFee;

  if (cart.length === 0 && !orderPlaced) {
  return <Navigate to="/cart" replace />;
 }

  return (
    <main className="bg-[#FFF8F5] px-4 sm:px-6 lg:pl-12 lg:pr-6 py-4">
      <div>
        <div className="flex items-center gap-1 flex-wrap">
         <Link to="/">
          <h4 className="hover:text-[#AD8987] transition-colors duration-300 text-xs font-['DM_Sans'] text-[#43251B]">Home</h4>
         </Link>

          <img
            className="h-4 w-3 shrink-0"
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy1yaWdodCBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik01IDEyaDE0Ii8+PHBhdGggZD0ibTEyIDUgNyA3LTcgNyIvPjwvc3ZnPg=="
            alt=""
          />

          <Link
           to="/cart"
            className="hover:text-[#AD8987] transition-colors duration-300 text-xs font-['DM_Sans'] text-[#43251B] "
>
          <h4 className="text-xs font-['DM_Sans']">
              Shopping Cart
          </h4>
         </Link>
           
          

          <img
            className="h-4 w-3 shrink-0"
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy1yaWdodCBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik01IDEyaDE0Ii8+PHBhdGggZD0ibTEyIDUgNyA3LTcgNyIvPjwvc3ZnPg=="
            alt=""
          />

          <h4 className="text-xs font-['DM_Sans'] text-[#43251B]">
            Checkout
          </h4>
        </div>

        <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl font-['Playfair_Display'] text-[#43251B]">
              Checkout
            </h1>

            <p className="text-sm font-['DM_Sans'] text-[#5A3C2A]">
              You're one step away from enjoying your favorites.
            </p>
          </div>

          <div className="w-full sm:w-fit lg:mr-6 flex flex-wrap items-center gap-2 rounded-full shadow-md bg-white px-3 py-2 text-sm font-['DM_Sans']">
            <div className="bg-[#FFD6D4] w-4 h-4 rounded-full flex items-center justify-center shrink-0">
              <span className="text-[#43251B] text-xs">✓</span>
            </div>

            <Link
                to="/cart"
                className="hover:text-[#AD8987] transition-colors duration-300 text-xs font-['DM_Sans'] text-[#43251B]"
>
                <span className="text-xs">Cart</span>
           </Link>

            <img
              className="w-3 h-3"
              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNhZGFjYWMiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy1yaWdodCBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik01IDEyaDE0Ii8+PHBhdGggZD0ibTEyIDUgNyA3LTcgNyIvPjwvc3ZnPg=="
              alt=""
            />

            <div className="flex items-center gap-2 rounded-full bg-[#43251B] py-1 pl-1 pr-3">
              <div className="bg-white/20 w-4 h-4 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">2</span>
              </div>

              <span className="text-white text-xs font-medium">Details</span>
            </div>

            <div className="bg-[#FFD6D4] w-4 h-4 rounded-full flex items-center justify-center">
              <span className="text-[#adacac] text-xs">3</span>
            </div>

            <span className="text-[#adacac] text-xs">Confirmed</span>
          </div>
        </div>
      </div>

      <div className="mt-2 flex flex-col lg:flex-row lg:items-start gap-6">
        <div className="w-full lg:flex-1 lg:max-w-[570px] min-w-0">
          <form
            onSubmit={handleSubmit}
            className="mt-6 w-full rounded-2xl bg-white p-4 sm:p-6 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 shrink-0 rounded-full bg-[#FFF1E8] flex items-center justify-center">
                  <img
                    className="w-5 h-5"
                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiI+PHBhdGggZD0iTTIwIDEwYzAgNS01LjUgMTEtOC4wIDExUzQgMTUgNCAxMGE4IDggMCAxIDEgMTYgMCIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTAiIHI9IjMiLz48L3N2Zz4="
                    alt="Location"
                  />
                </div>

                <div>
                  <h2 className="text-base sm:text-lg font-['DM_Sans'] font-semibold text-[#43251B]">
                    Customer & Delivery Details
                  </h2>

                  <p className="text-xs font-['DM_Sans'] text-[#5A3C2A]">
                    Provide your pickup or drop-off preferences
                  </p>
                </div>
              </div>

              <span className="self-start rounded-full bg-[#FFD6D4] px-3 py-1 text-xs font-['DM_Sans'] text-[#79504A]">
                Fresh Batch
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              <div>
                <label className="block mb-2 text-xs font-['DM_Sans'] text-black">
                  Full Name <span className="text-red-600">*</span>
                </label>

                <input
                  type="text"
                  required
                  placeholder="Marwa Thiab"
                  className="w-full min-w-0 rounded-full bg-[#FFF8F5] px-4 py-3 text-sm font-['DM_Sans'] outline-none"
                />
              </div>

              <div>
                <label className="block mb-2 text-xs font-['DM_Sans'] text-black">
                  Phone Number <span className="text-red-600">*</span>
                </label>

                <input
                  type="tel"
                  required
                  maxLength={10}
                  pattern="059[0-9]{7}"
                  placeholder="059 123 4567"
                  className="w-full min-w-0 rounded-full bg-[#FFF8F5] px-4 py-3 text-sm font-['DM_Sans'] outline-none"
                />
              </div>
            </div>

            <div className="mb-5">
              <h3 className="mb-2 text-xs font-['DM_Sans'] text-black">
                Choose Fulfillment Method
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="flex cursor-pointer gap-2 rounded-2xl bg-[#F8E4D6] p-3 sm:p-4">
                  <input
                    type="radio"
                    name="fulfillment"
                    value="pickup"
                    checked={fulfillment === "pickup"}
                    onChange={() => setFulfillment("pickup")}
                    className="mt-1 accent-[#43251B] shrink-0"
                  />

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold font-['DM_Sans'] text-[#43251B]">
                        Pickup at Cafe
                      </span>

                      <span className="text-[10px] font-['DM_Sans'] text-[#43251B]">
                        Free
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-['DM_Sans'] text-[#5A3C2A]">
                      Ready in 10–15 mins
                    </p>

                    <p className="mt-1 text-[10px] font-['DM_Sans'] text-[#5A3C2A]">
                      240 Elm St, Campus West
                    </p>
                  </div>
                </label>

                <label className="flex cursor-pointer gap-2 rounded-2xl bg-[#FFF1E8] p-3 sm:p-4">
                  <input
                    type="radio"
                    name="fulfillment"
                    value="delivery"
                    checked={fulfillment === "delivery"}
                    onChange={() => setFulfillment("delivery")}
                    className="mt-1 accent-[#43251B] shrink-0"
                  />

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1">
                      <span className="text-sm font-semibold font-['DM_Sans'] text-[#43251B]">
                        Local Delivery
                      </span>

                      <span className="rounded-full bg-[#FFD6D4] px-2 py-0.5 text-[10px] text-[#79504A]">
                        +₪10
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-['DM_Sans'] text-[#5A3C2A]">
                      Delivered in 30–40 mins
                    </p>

                    <p className="mt-1 text-[10px] font-['DM_Sans'] text-[#5A3C2A]">
                      Bicycle courier service
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {fulfillment === "delivery" && (
              <div className="mb-5">
                <label className="block mb-2 text-xs font-['DM_Sans'] text-black">
                  Delivery Address <span className="text-red-600">*</span>
                </label>

                <input
                  type="text"
                  required
                  placeholder="Enter your delivery address"
                  className="w-full rounded-full bg-[#FFF8F5] px-4 py-3 text-sm font-['DM_Sans'] outline-none"
                />
              </div>
            )}

            <div className="mb-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <label className="text-xs font-['DM_Sans'] text-black">
                  Special Notes or Dietary Requests
                </label>

                <span className="text-xs font-['DM_Sans'] text-gray-500 shrink-0">
                  Optional
                </span>
              </div>

              <textarea
                rows={2}
                placeholder="e.g., Oat milk substitution confirmed, extra napkins, or please ring bell..."
                className="w-full resize-none rounded-2xl bg-[#FFF8F5] px-4 py-3 text-sm font-['DM_Sans'] outline-none"
              />
            </div>

            <div className="rounded-2xl bg-[#F8E4D6] p-3 sm:p-4">
              <h3 className="mb-1 text-base font-semibold font-['DM_Sans'] text-[#43251B] flex items-center gap-2">
                <img
                  src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jcmVkaXQtY2FyZCBwcmV2aWV3LWljb24iPjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIxNCIgeD0iMiIgeT0iNSIgcng9IjIiLz48bGluZSB4MT0iMiIgeDI9IjIyIiB5MT0iMTAiIHkyPSIxMCIvPjxwYXRoIGQ9Ik02IDE0aDIiLz48L3N2Zz4="
                  alt="Payment"
                  className="w-5 h-5 shrink-0"
                />
                Payment Method
              </h3>

              <p className="mb-3 text-xs font-['DM_Sans'] text-[#5A3C2A]">
                Pay upon receiving your order — no online credit card required
              </p>

              <div className="flex items-center justify-between gap-2 rounded-2xl sm:rounded-full bg-white px-3 sm:px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFD6D4]">
                    <img
                      src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jaXJjbGUtZG9sbGFyLXNpZ24gcHJldmlldy1pY29uIj48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIvPjxwYXRoIGQ9Ik0xNiA4aC02YTIgMiAwIDEgMCAwIDRoNGEyIDIgMCAxIDEgMCA0SDgiLz48cGF0aCBkPSJNMTIgMThWNiIvPjwvc3ZnPg=="
                      alt="Cash"
                      className="w-5 h-5 object-contain"
                    />
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-sm font-semibold font-['DM_Sans'] text-[#43251B]">
                      Cash on Pickup
                    </h4>

                    <p className="text-xs font-['DM_Sans'] text-[#5A3C2A]">
                      Pay with cash or card upon receipt
                    </p>
                  </div>
                </div>

                <span className="text-lg text-[#43251B] shrink-0">✓</span>
              </div>

              <p className="mt-3 text-[10px] font-['DM_Sans'] text-[#5A3C2A]">
                ♧ Contactless card, Apple Pay, & cash accepted at pickup counter or
                doorstep
              </p>
            </div>

            <button
              type="submit"
              className="mt-5 block w-full rounded-full bg-[#43251B] py-3 text-center text-sm font-semibold font-['DM_Sans'] text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#5A3C2A]"
            >
              Confirm Order →
            </button>

            <p className="mt-2 text-center text-[10px] font-['DM_Sans'] text-[#43251B]">
              By clicking confirm, you place an immediate kitchen order with Corner
              Cafe.
            </p>
          </form>
        </div>

        <div className="w-full lg:flex-1 lg:min-w-0 mt-0 lg:mt-6">
          <div className="bg-white rounded-2xl shadow-md w-full p-4 sm:p-6">
            <div className="flex items-center justify-between gap-3 mb-6">
              <h1 className="text-xl font-['Playfair_Display'] text-[#43251B]">
                Order Summary
              </h1>

              <span className="rounded-full bg-[#FFD6D4] px-3 py-1 text-xs font-['DM_Sans'] text-[#79504A] shrink-0">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            </div>

            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.mainImage}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />

                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#43251B]">
                        {item.name}
                      </p>

                      <p className="text-xs text-[#43251B]/60">
                        Qty: {item.quantity}
                      </p>

                      <p className="text-xs text-[#5A3C2A]">
                        ₪{Number(item.price).toFixed(2)} each
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-[#43251B] shrink-0">
                    ₪{(Number(item.price) * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <hr className="border-t border-[#43251B]/10 my-4" />

            <div className="w-full">
              <div className="w-full rounded-2xl bg-[#FFF1E8] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 text-sm font-['DM_Sans'] text-[#5A3C2A]">
                  <span>Items Subtotal</span>
                  <span className="text-[#43251B]">₪{subtotal.toFixed(2)}</span>
                </div>

                <div className="mt-2 flex items-center justify-between gap-2 text-sm font-['DM_Sans'] text-[#5A3C2A]">
                  <span>
                    {fulfillment === "delivery" ? "Delivery Fee" : "Cafe Pickup Fee"}
                  </span>
                  <span>₪{deliveryFee.toFixed(2)}</span>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="text-base sm:text-lg font-semibold font-['DM_Sans'] text-[#43251B]">
                    Total Amount
                  </span>

                  <span className="text-xl font-bold font-['Playfair_Display'] text-[#43251B]">
                    ₪{total.toFixed(2)}
                  </span>
                </div>
              </div>

              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col items-center justify-center gap-1 rounded-2xl sm:rounded-full bg-[#F8E4D6] px-3 py-3">
                  <img
                    className="h-4 w-4"
                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jb2ZmZWUiPjxwYXRoIGQ9Ik0xMCAydjIiLz48cGF0aCBkPSJNMTQgMnYyIi8+PHBhdGggZD0iTTE2IDhhMSAxIDAgMCAxIDEgMXY4YTQgNCAwIDAgMS00IDRIN2E0IDQgMCAwIDEtNC00VjhoMTRhNCA0IDAgMSAxIDAgOGgtMSIvPjxwYXRoIGQ9Ik02IDJ2MiIvPjwvc3ZnPg=="
                    alt="Coffee cup"
                  />

                  <span className="text-center text-[10px] font-semibold font-['DM_Sans'] text-[#43251B]">
                    100% Arabica Fair Trade
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center gap-1 rounded-2xl sm:rounded-full bg-[#F8E4D6] px-3 py-3">
                  <img
                    className="h-4 w-4"
                    src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jcm9pc3NhbnQgcHJldmlldy1pY29uIj48cGF0aCBkPSJNMTAuMiAxOEg0Ljc3NGExLjUgMS41IDAgMCAxLTEuMzUyLS45NyAxMSAxMSAwIDAgMSAuMTMyLTYuNDg3Ii8+PHBhdGggZD0iTTE4IDEwLjJWNC43NzRhMS41IDEuNSAwIDAgMC0uOTctMS4zNTIgMTEgMTEgMCAwIDAtNi40ODYuMTMyIi8+PHBhdGggZD0iTTE4IDVhNCAzIDAgMCAxIDQgMyAyIDIgMCAwIDEtMiAyIDEwIDEwIDAgMCAwLTUuMTM5IDEuNDIiLz48cGF0aCBkPSJNNSAxOGEzIDQgMCAwIDAgMyA0IDIgMiAwIDAgMCAyLTIgMTAgMTAgMCAwIDEgMS40Mi01LjE0Ii8+PHBhdGggZD0iTTguNzA5IDIuNTU0YTEwIDEwIDAgMCAwLTYuMTU1IDYuMTU1IDEuNSAxLjUgMCAwIDAgLjY3NiAxLjYyNmw5LjgwNyA1LjQyYTIgMiAwIDAgMCAyLjcxOC0yLjcxOGwtNS40Mi05LjgwN2ExLjUgMS41IDAgMCAwLTEuNjI2LS42NzYiLz48L3N2Zz4="
                    alt="Croissant"
                  />

                  <span className="text-center text-[10px] font-semibold font-['DM_Sans'] text-[#43251B]">
                    Handcrafted Daily
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
