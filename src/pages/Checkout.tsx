
import { Link } from "react-router";
import { useState } from "react";

function Checkout() {
    const [fulfillment, setFulfillment] = useState("pickup");
  return (
    <main className="pl-12 py-4 bg-[#FFF8F5]">
      <div>
        <div className="flex items-center gap-1">
          <h4 className="text-xs font-['DM_Sans'] text-[#43251B]">Home</h4>

          <img
            className="h-4 w-3 shrink-0"
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy1yaWdodCBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik01IDEyaDE0Ii8+PHBhdGggZD0ibTEyIDUgNyA3LTcgNyIvPjwvc3ZnPg=="
            alt=""
          />

          <h4 className="text-xs font-['DM_Sans'] text-[#43251B]">
            Shopping Cart
          </h4>

          <img
            className="h-4 w-3 shrink-0"
            src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy1yaWdodCBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik01IDEyaDE0Ii8+PHBhdGggZD0ibTEyIDUgNyA3LTcgNyIvPjwvc3ZnPg=="
            alt=""
          />

          <h4 className="text-xs font-['DM_Sans'] text-[#43251B]">
            Checkout
          </h4>
        </div>

        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-['Playfair_Display'] text-[#43251B]">
              Checkout
            </h1>

            <p className="text-sm font-['DM_Sans'] text-[#5A3C2A]">
              You're one step away from enjoying your favorites.
            </p>
          </div>

          <div className="mr-12 w-70 h-8 flex items-center gap-2 rounded-full shadow-md bg-white px-3 py-1.5 text-sm font-['DM_Sans']">
            <div className="bg-[#FFD6D4] justify-self-center w-4 h-4 rounded-full flex items-center justify-center">
              <span className="text-[#43251B] text-xs">✓</span>
            </div>

            <span className="font-['DM_Sans'] text-[#43251B] text-xs">
              Cart
            </span>

            <img
              className="w-3 h-3"
              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNhZGFjYWMiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy1yaWdodCBwcmV2aWV3LWljb24iPjxwYXRoIGQ9Ik01IDEyaDE0Ii8+PHBhdGggZD0ibTEyIDUgNyA3LTcgNyIvPjwvc3ZnPg=="
              alt=""
            />

            <div className="flex items-center gap-2 rounded-full bg-[#43251B] py-1 pl-1 pr-3">
              <div className="bg-white/20 w-4 h-4 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">2</span>
              </div>

              <span className="font-['DM_Sans'] text-white text-xs font-medium">
                Details
              </span>
            </div>

            <div className="bg-[#FFD6D4] justify-self-center w-4 h-4 rounded-full flex items-center justify-center">
              <span className="text-[#adacac] text-xs">3</span>
            </div>

            <span className="font-['DM_Sans'] text-[#adacac] text-xs">
              Confirmed
            </span>
          </div>
        </div>
      </div>
     <div className="flex justify-between">
        <div>
      <div className="mt-6 w-[570px] rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#FFF1E8] flex items-center justify-center">
              <img
                className="w-5 h-5"
                src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiI+PHBhdGggZD0iTTIwIDEwYzAgNS01LjUgMTEtOC4wIDExUzQgMTUgNCAxMGE4IDggMCAxIDEgMTYgMCIvPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTAiIHI9IjMiLz48L3N2Zz4="
                alt="Location"
              />
            </div>

            <div>
              <h2 className="text-lg font-['DM_Sans'] font-semibold text-[#43251B]">
                Customer & Delivery Details
              </h2>

              <p className="text-xs font-['DM_Sans'] text-[#5A3C2A]">
                Provide your pickup or drop-off preferences
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[#FFD6D4] px-3 py-1 text-xs font-['DM_Sans'] text-[#79504A]">
            Fresh Batch
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-5">
          <div>
            <label className="block mb-2 text-xs font-['DM_Sans'] text-black">
              Full Name <span className="text-red-600">*</span>
            </label>

            <input
              type="text"
              placeholder="Marwa Thiab"
              className="w-full rounded-full bg-[#FFF8F5] px-4 py-3 text-sm font-['DM_Sans'] outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 text-xs font-['DM_Sans'] text-black">
              Phone Number <span className="text-red-600">*</span>
            </label>

            <input
              type="tel"
              placeholder="+970 59 123 4567"
              className="w-full rounded-full bg-[#FFF8F5] px-4 py-3 text-sm font-['DM_Sans'] outline-none"
            />
          </div>
        </div>

        <div className="mb-5">
          <h3 className="mb-2 text-xs font-['DM_Sans'] text-black">
            Choose Fulfillment Method
          </h3>

          <div className="grid grid-cols-2 gap-2">
            <label className="flex cursor-pointer gap-2 rounded-2xl bg-[#F8E4D6] p-4">
              <input
                type="radio"
                name="fulfillment"
               value="pickup"
               defaultChecked
               onChange={() => setFulfillment("pickup")}
               className="mt-1 accent-[#43251B]"
              />

              <div>
                <div className="flex items-center gap-2">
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

            <label className="flex cursor-pointer gap-2 rounded-2xl bg-[#FFF1E8] p-4">
              <input
                type="radio"
                name="fulfillment"
                value="delivery"
                onChange={() => setFulfillment("delivery")}
                className="mt-1 accent-[#43251B]"
              />

              <div>
                <div className="flex items-center gap-1">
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
             placeholder="Enter your delivery address"
             className="w-full rounded-full bg-[#FFF8F5] px-4 py-3 text-sm font-['DM_Sans'] outline-none"
           />
           </div>
             )}

        <div className="mb-5">
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-['DM_Sans'] text-black">
              Special Notes or Dietary Requests
            </label>

            <span className="text-xs font-['DM_Sans'] text-gray-500">
              Optional
            </span>
          </div>

          <textarea
            rows={2}
            placeholder="e.g., Oat milk substitution confirmed, extra napkins, or please ring bell..."
            className="w-full resize-none rounded-full bg-[#FFF8F5] px-4 py-3 text-sm font-['DM_Sans'] outline-none"
          />
        </div>

        <div className="rounded-2xl bg-[#F8E4D6] p-4">
          <h3 className="mb-1 text-base font-semibold font-['DM_Sans'] text-[#43251B] flex items-center gap-2">
            <img
              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jcmVkaXQtY2FyZCBwcmV2aWV3LWljb24iPjxyZWN0IHdpZHRoPSIyMCIgaGVpZ2h0PSIxNCIgeD0iMiIgeT0iNSIgcng9IjIiLz48bGluZSB4MT0iMiIgeDI9IjIyIiB5MT0iMTAiIHkyPSIxMCIvPjxwYXRoIGQ9Ik02IDE0aDIiLz48L3N2Zz4="
              alt="Payment"
              className="w-5 h-5"
            />
            Payment Method
          </h3>

          <p className="mb-3 text-xs font-['DM_Sans'] text-[#5A3C2A]">
            Pay upon receiving your order — no online credit card required
          </p>

          <div className="flex items-center justify-between rounded-full bg-white px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFD6D4]">
                <img
                  src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jaXJjbGUtZG9sbGFyLXNpZ24gcHJldmlldy1pY29uIj48Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIvPjxwYXRoIGQ9Ik0xNiA4aC02YTIgMiAwIDEgMCAwIDRoNGEyIDIgMCAxIDEgMCA0SDgiLz48cGF0aCBkPSJNMTIgMThWNiIvPjwvc3ZnPg=="
                  alt="Cash"
                  className="w-5 h-5 object-contain"
                />
              </div>

              <div>
                <h4 className="text-sm font-semibold font-['DM_Sans'] text-[#43251B]">
                  Cash on Pickup
                </h4>

                <p className="text-xs font-['DM_Sans'] text-[#5A3C2A]">
                  Pay with cash or card upon receipt
                </p>
              </div>
            </div>

            <span className="text-lg text-[#43251B]">✓</span>
          </div>

          <p className="mt-3 text-[10px] font-['DM_Sans'] text-[#5A3C2A]">
            ♧ Contactless card, Apple Pay, & cash accepted at pickup counter or
            doorstep
          </p>
        </div>

        <Link
          to="/confirmation"
          className="mt-5 block w-full rounded-full bg-[#43251B] py-3 text-center text-sm font-semibold font-['DM_Sans'] text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#5A3C2A]"
        >
          Confirm Order →
        </Link>

        <p className="mt-2 text-center text-[10px] font-['DM_Sans'] text-[#43251B]">
          By clicking confirm, you place an immediate kitchen order with Corner
          Cafe.
        </p>
      </div>

         </div> 

<div className="bg-white rounded-2xl shadow-md mr-6 mt-6 w-150 h-130">

  <div className="flex items-center justify-between mb-6">
    <div>
      <h1 className="pl-6 pt-6 text-xl font-['Playfair_Display'] text-[#43251B]">
        Order Summary
      </h1>
    </div>

    <div className="pr-5 pt-6">
      <span className="rounded-full bg-[#FFD6D4] px-3 py-1 text-xs font-['DM_Sans'] text-[#79504A]">
        0 items
      </span>
    </div>
  </div>

  <hr className="mt-50 border-t border-[#43251B]/10 my-4" />

  <div className="w-80 mx-5">

    <div className="w-140 rounded-2xl bg-[#FFF1E8] p-5">

      <div className="flex items-center justify-between text-sm font-['DM_Sans'] text-[#5A3C2A]">
        <span>Items Subtotal</span>
        <span className="text-[#43251B]">₪0.00</span>
      </div>

      <div className="mt-2 flex items-center justify-between text-sm font-['DM_Sans'] text-[#5A3C2A]">
        <span>Cafe Pickup Fee</span>
        <span> ₪0.00</span>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <span className="text-lg font-semibold font-['DM_Sans'] text-[#43251B]">
          Total Amount
        </span>

        <span className="text-xl font-bold font-['Playfair_Display'] text-[#43251B]">
          ₪0.00
        </span>
      </div>

    </div>

    <div className="pl-6 mt-3 grid grid-cols-2 gap-70">

      <div className="w-60 flex flex-col items-center gap-1 rounded-full bg-[#F8E4D6] px-4 py-3">
        <img
          className="h-4 w-4"
          src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jb2ZmZWUgcHJldmlldy1pY29uIj48cGF0aCBkPSJNMTAgMnYyIi8+PHBhdGggZD0iTTE0IDJ2MiIvPjxwYXRoIGQ9Ik0xNiA4YTEgMSAwIDAgMSAxIDF2OGE0IDQgMCAwIDEtNCA0SDdhNCA0IDAgMCAxLTQtNFY5YTEgMSAwIDAgMSAxLTFoMTRhNCA0IDAgMSAxIDAgOGgtMSIvPjxwYXRoIGQ9Ik02IDJ2MiIvPjwvc3ZnPg=="
          alt="Coffee cup"
        />

        <span className="text-[10px] font-semibold font-['DM_Sans'] text-[#43251B]">
          100% Arabica Fair Trade
        </span>
      </div>

      <div className="w-60 flex flex-col items-center gap-1 rounded-full bg-[#F8E4D6] px-4 py-3">
        <img
          className="h-4 w-4"
          src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM0MzI1MUIiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jcm9pc3NhbnQgcHJldmlldy1pY29uIj48cGF0aCBkPSJNMTAuMiAxOEg0Ljc3NGExLjUgMS41IDAgMCAxLTEuMzUyLS45NyAxMSAxMSAwIDAgMSAuMTMyLTYuNDg3Ii8+PHBhdGggZD0iTTE4IDEwLjJWNC43NzRhMS41IDEuNSAwIDAgMC0uOTctMS4zNTIgMTEgMTEgMCAwIDAtNi40ODYuMTMyIi8+PHBhdGggZD0iTTE4IDVhNCAzIDAgMCAxIDQgMyAyIDIgMCAwIDEtMiAyIDEwIDEwIDAgMCAwLTUuMTM5IDEuNDIiLz48cGF0aCBkPSJNNSAxOGEzIDQgMCAwIDAgMyA0IDIgMiAwIDAgMCAyLTIgMTAgMTAgMCAwIDEgMS40Mi01LjE0Ii8+PHBhdGggZD0iTTguNzA5IDIuNTU0YTEwIDEwIDAgMCAwLTYuMTU1IDYuMTU1IDEuNSAxLjUgMCAwIDAgLjY3NiAxLjYyNmw5LjgwNyA1LjQyYTIgMiAwIDAgMCAyLjcxOC0yLjcxOGwtNS40Mi05LjgwN2ExLjUgMS41IDAgMCAwLTEuNjI2LS42NzYiLz48L3N2Zz4="
          alt="Croissant"
        />

        <span className="text-[10px] font-semibold font-['DM_Sans'] text-[#43251B]">
          Handcrafted Daily
        </span>
      </div>

    </div>

  </div>
</div>



       </div>

    </main>
  );
}

export default Checkout;
