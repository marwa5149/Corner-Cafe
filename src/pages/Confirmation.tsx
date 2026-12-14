
import { Link } from 'react-router'
import { Check } from 'lucide-react'

function Confirmation() {
    return (
        <section className="bg-[#FFF8F5] pt-24 pb-40 px-4 min-h-screen flex justify-center items-start">

            <div className="bg-white min-h-[360px] w-full max-w-[360px] rounded-xl shadow-lg pt-12 pb-8 px-4 sm:px-6">

                <div className="bg-[#FFD6D4] mx-auto w-12 h-12 rounded-full flex items-center justify-center">
                    <Check className="w-6 h-6 text-[#43251B]" />
                </div>

                <h1 className="text-center text-2xl sm:text-3xl font-['Playfair_Display'] text-[#43251B] mt-2">
                    Order Confirmed!
                </h1>

                <h2 className="text-center font-['DM_Sans'] text-[#43251B]">
                    Thank you for your order!
                </h2>

                <div className="text-center">
                    <h6 className="font-['DM_Sans'] pt-2 text-[#6B5148] text-xs">
                        We appreciate you choosing Corner Cafe.
                        <br />
                        We hope you enjoy your order!
                    </h6>
                </div>

                <div className="pt-12 flex justify-center">
                    <Link to="/">
                        <button className="bg-[#43251B] px-4 py-3 transition-all delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-[#5A3C2A] shadow-md text-sm rounded-full font-['DM_Sans'] text-[#ffffff]">
                            Back to Home
                        </button>
                    </Link>
                </div>

            </div>

        </section>
    )
}

export default Confirmation;