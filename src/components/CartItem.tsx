import { DollarSign, Plus, Minus, X } from "lucide-react"
import { useEffect, useState } from "react";

type CartItemProps = {
    name: string;
    price: number;
    quantity: number;
    pic: string;

    tags: string[];
    onRemove: () => void;
};
const buttonStyle = `
  transition-colors duration-200
  hover:text-[#A47755]
  focus-visible:outline-2
  focus-visible:outline-[#A47755]
  focus-visible:outline-offset-4
  focus-visible:rounded-sm

font-bold
text-[#544744]
`;
export default function CartItem({ name, price, quantity, pic, tags, onRemove }: CartItemProps) {
    const [quantit, setQuantity] = useState(quantity);

    return (
        <section className="flex flex-wrap sm:flex-nowrap items-center gap-3 sm:gap-5 p-3 sm:p-5 border-b-1 border-[#A47755]/10">
            <img src={pic} alt={name} className="w-20 h-20 aspect-square rounded-full object-cover shrink-0" />
            <div className="space-y-2">
                <h1 className="font-['Playfair_Display'] font-semibold text-xl">{name}</h1>
                {tags.length > 0 && tags.map((tag) => (

                    <span key={tag} className="bg-[#F8E5D6] inline-block rounded-4xl text-center px-1.5 text-xs md:text-sm m-1 "> {tag}</span>
                ))}
                <div className="flex whitespace-nowrap">
                    <DollarSign size={16} className="translate-y-[5px]" />
                    <span>{price.toFixed(2)} for each</span>
                </div>
            </div>

            <div className=" bg-[#F8E5D6] h-10 rounded-4xl flex justify-between items-center px-3 gap-1 md:gap-3 ml-auto">
                <button className={buttonStyle}
                    onClick={() => setQuantity(Math.max(1, quantit - 1))}><Minus size={20} /></button>
                <span>{quantit}</span>
                <button className={buttonStyle} onClick={() => setQuantity(quantit + 1)}><Plus size={20} /></button>
            </div>

            <div className="flex items-center gap-1 shrink-0 ">
                <DollarSign size={20} className="translate-y-[3px]" />
                <p className="text-xl font-semibold">{(price * quantit).toFixed(2)}</p>
                <button className={`${buttonStyle} ml-2`} onClick={onRemove}
                ><X /></button>

            </div>

        </section>
    );
}