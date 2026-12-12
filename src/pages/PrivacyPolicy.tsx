
import { Clock, CircleCheck, ArrowRight } from "lucide-react";
import PolicySection
    from "../components/PolicySection";
import { Link } from "react-router-dom";




const policies = [
    {
        number: "01",
        title: "Information We Collect",
        description: (

            <p>When you place an order, we may collect personal information such as your name,
                phone number, delivery address, and order details. We may also collect basic information
                about how you use our website to help improve your experience.</p>

        )

    },
    {
        number: "02",
        title: "How We Use Your Information",
        description: (
            <>
                <p>We use your information to:</p>

                <ul className="pl-6 mt-2 space-y-3">
                    <li className="flex items-center gap-2 ">
                        <CircleCheck className="w-4 h-4  text-[#765755]" />
                        <span>Process and confirm your orders.</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <CircleCheck className="w-4 h-4 text-[#765755]" />
                        <span>Contact you about your order when necessary.</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <CircleCheck className="w-4 h-4 text-[#765755]" />
                        <span>Arrange order delivery or pickup.</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <CircleCheck className="w-4 h-4 text-[#765755]" />
                        <span>Improve our menu, website, and customer experience.</span>
                    </li>

                </ul>
            </>
        )
    },
    {
        number: "03",
        title: "Sharing Your Information",
        description: (

            <p>We do not sell or rent your personal information to third parties. We only share information when necessary to process your order, arrange delivery, or comply with applicable legal requirements.</p>

        )
    }
    ,
    {
        number: "04",
        title: "Payment Information",
        description: (
            <p>Corner Cafe does not collect or store credit card details through this website. Any payment arrangements will be communicated clearly during the ordering process.</p>

        )
    }
    , {
        number: "05",
        title: "Cookies and Website Usage",
        description: (
            <p>Our website may use basic browser storage or similar technologies to remember your shopping cart and improve your browsing experience. You can manage or clear this information through your browser settings.</p>

        )
    },
    {
        number: "06",
        title: "Data Security",
        description: (

            <p>We take reasonable steps to protect your personal information from unauthorized access, misuse, or disclosure.</p>

        )
    }

    ,
    {
        number: "07",
        title: "Your Privacy Rights",
        description: (

            <p>You may contact us to ask about the personal information we hold about you or request corrections where appropriate.</p>

        )
    }
    ,
    {
        number: "08",
        title: "Changes to This Policy",
        description: (

            <p>We may update this Privacy Policy when necessary. Any updates will be published on this page.</p>

        )
    }
    ,
    {
        number: "09",
        title: "Contact Us",
        description: (
            <>
                <p>If you have any questions about this Privacy Policy, please contact us through the contact information provided on the Corner Cafe website.</p>
                <Link
                    to="/contact"
                    className="inline-flex items-center gap-1 text-black font-semibold hover:text-[#A47755] transition-colors"
                >
                    Visit Contact Page
                    <ArrowRight size={16} />
                </Link>            </>
        )
    }

];
export default function PrivacyPolicy() {
    return (
        <section>
            <article className="w-full max-w-4xl mx-auto px-4 md:px-6 py-10">
                <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#F2DFCF] text-[#43251C] text-sm">
                    <span>Corner Cafe • Legal & Transparency</span>
                </div>

                <h1 className="font-['Playfair_Display'] font-bold text-[#43251C] text-4xl md:text-6xl pt-6">Privacy Policy</h1>
                <div className="flex items-start gap-2 mt-1">
                    <Clock className="w-4 h-4  mt-1" />

                    <p>Last Updated: October 2026</p>
                </div>

                <div className="flex items-center gap-2 p-8 rounded-4xl bg-[#FFF1E7] text-[#43251C] mt-3">
                    <p>At Corner Cafe, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and protect your information when you browse our website or place an order.</p>
                </div>


                {policies.map((policy) => (
                    <PolicySection
                        key={policy.number}
                        number={policy.number}
                        title={policy.title}
                        description={policy.description}
                    />

                ))}
                <div className="flex flex-col items-center mt-6">
                    <hr className="w-20 h-2 border-t-3 border-[#F2DFCF]" />

                    <p className=" text-xl text-[#43251C] italic font-['Playfair_Display'] font-semibold text-center pt-1">
                        Thank you for choosing Corner Cafe!
                    </p>
                </div>
            </article>
        </section>
    );
}