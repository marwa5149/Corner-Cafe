import { Phone, Mail, MapPin, Clock } from 'lucide-react' // icon nada
import { FaInstagram, FaFacebook, FaTiktok, } from 'react-icons/fa6'// icon nada 2
function ContactUs() {
    return (
        <main className="min-h-screen bg-[#fff8f4] text-[#43251c]">
            <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
                {/*txt tpo */}
                <div className="mb-10 text-center">
                    <p className="mb-3 text-xs font-semibold text-[#9b8175]">
                        C O R N E R C A F E  /  C O N T A C T
                    </p>

                    <h1 className="font-serif text-4xl font-bold sm:text-5xl">
                        Contact Us
                    </h1>

                    <p className="mt-3 text-sm text-[#806c62]">
                        We'd love to hear from you!
                    </p>
                </div>

                {/* 1+2 */}
                <div className="grid grid-cols-1 items-stretch gap-6 sm:gap-7 md:grid-cols-[2fr_3fr] lg:gap-8">

                    {/* 1,1 get*/}
                    <section className="flex h-full flex-col rounded-3xl border border-[#eadbd2] bg-[#fff1ec] p-6 sm:p-8">

                        <h2 className="font-serif text-2xl font-bold">
                            Get in Touch
                        </h2>

                        <div className="mt-7 space-y-6">

                            {/* Phone 1,1,1 */}
                            <div className="flex items-start gap-4">
                                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#43251c]" /> {/* phonee icon* from nada*/}

                                <div>
                                    <p className="text-xs font-semibold text-[#9b8175]">
                                        PHONE
                                    </p>
                                    <p className="mt-1 text-sm text-[#43251c]">
                                        (555) 234-5678
                                    </p>
                                </div>
                            </div>

                            {/* Email 1,1,2*/}
                            <div className="flex items-start gap-4">
                                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#43251c]" /> {/*email icon from nada*/}

                                <div>
                                    <p className="text-xs font-semibold text-[#9b8175]">
                                        EMAIL
                                    </p>
                                    <p className="mt-1 text-sm text-[#43251c]">
                                        hello@cornercafe.com
                                    </p>
                                </div>
                            </div>

                            {/* Location 1,1,3 */}
                            <div className="flex items-start gap-4">
                                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#43251c]" /> {/*location icon from nada*/}

                                <div>
                                    <p className="text-xs font-semibold text-[#9b8175]">
                                        LOCATION
                                    </p>
                                    <p className="mt-1 text-sm text-[#43251c]">
                                        124 Maplewood Avenue, Corner Block, Downtown
                                    </p>
                                </div>
                            </div>

                            {/* time 1,1,4 */}
                            <div className="flex items-start gap-4">
                                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#43251c]" /> {/* time icon */}

                                <div>
                                    <p className="text-xs font-semibold text-[#9b8175]">
                                        WORKING HOURS
                                    </p>
                                    <p className="mt-1 text-sm leading-6 text-[#43251c]">
                                        Saturday – Thursday, 8:00 AM – 10:00 PM
                                    </p>
                                </div>
                            </div>

                        </div>


                        {/* 1,2 follow*/}
                        <div className="mt-auto border-t border-[#eadbd2] pt-6">

                            <h3 className="mb-4 text-sm font-semibold">
                                Follow Us
                            </h3>

                            <div className="flex items-center gap-4">
                                {/* 1,2,1 inst */}
                                <a
                                    href="https://www.instagram.com"
                                    target="_blank"
                                    aria-label="Instagram"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#43251c] shadow-sm transition hover:bg-[#43251c] hover:text-white" 
                                > {/*insta icon from nada*/}
                                    
                                    <FaInstagram size={17} />
                                </a>
                                {/* 1,2,2 face */}
                                <a
                                    href="https://www.facebook.com/ANajahUni/?locale=ar_AR"
                                    target="_blank"
                                    aria-label="Facebook"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#43251c] shadow-sm transition hover:bg-[#43251c] hover:text-white"
                                >
                                    {/*feac icon from nada*/}
                                    <FaFacebook size={17} />
                                </a>

                                <a
                                    href="https://www.tiktok.com/@anajahuni"
                                    target="_blank"
                                    aria-label="TikTok"
                                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#43251c] shadow-sm transition hover:bg-[#43251c] hover:text-white"
                                >   {/*tik icon from nada*/}
                                    <FaTiktok size={17} />
                                </a>

                            </div>
                        </div>
                    </section>

                    {/* 2 message */}
                    <section className="flex h-full flex-col rounded-3xl border border-[#eadbd2] bg-white p-6 sm:p-8">

                        <h2 className="font-serif text-2xl font-bold">
                            Send a Message
                        </h2>

                        <form
                            onSubmit={(e) => {
                                e.currentTarget.reset()
                                alert('Message sent successfully! ❤️ ')
                            }}
                            className="mt-6 flex flex-1 flex-col gap-5"
                        >
                            {/* 2,1 name */}
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    id="fullName"
                                    required
                                    className="w-full border border-[#eadbd2] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#806c62]"
                                />
                            </div>

                            {/* 2,2 email */}
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    className="w-full border border-[#eadbd2] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#806c62]"
                                />
                            </div>

                            {/* 2,3 sub */}
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    id="subject"
                                    required
                                    className="w-full border border-[#eadbd2] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#806c62]"
                                />
                            </div>

                            {/* 2,4 message */}
                            <div>
                                <label className="mb-2 block text-sm font-medium">
                                    Message
                                </label>

                                <textarea
                                    id="message"
                                    rows={4}
                                    required
                                    className="w-full border resize-none border-[#eadbd2] bg-white px-4 py-3 text-sm outline-none transition focus:border-[#806c62]"
                                />
                            </div>

                            {/* 2,5 btn*/}
                            <button
                                type="submit"
                                className="mt-auto w-fit rounded-full bg-[#80605c] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#43251c]"
                            >
                                Send Message
                            </button>

                        </form>
                    </section>

                </div>
            </section>
        </main>
    )
}

export default ContactUs
