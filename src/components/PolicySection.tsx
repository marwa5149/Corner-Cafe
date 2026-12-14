import type { ReactNode } from "react";


type PolicySectionProps = {
    number: string;
    title: string;
    description: ReactNode;
};

export default function PolicySection({ number, title, description }: PolicySectionProps) {
    return (
        <section>
            <div className="p-8 rounded-4xl bg-white text-[#43251C] mt-3">


                <div className="flex items-center gap-2">
                    <span>{number}</span>
                    <h2 className="font-['Playfair_Display'] font-semibold text-[#43251C] text-2xl  ">{title}</h2>
                </div>
                <div className="mt-4 text-[#765755] text-base leading-relaxed">{description}</div>
            </div>
        </section>
    );
}