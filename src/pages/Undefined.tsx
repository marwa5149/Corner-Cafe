import { Link } from "react-router-dom"
import und from "../assets/ca.jpg";
function Undefined() {
    return (
        <article className="my-auto  w-full max-w-4xl mx-auto px-4 md:px-6 py-10 text-center text-[#43251C]">
            <p className="text-[#A47755]">CORNER CAFE</p>
            <h1 className="font-bold text-4xl">404</h1>
            <img src={und} className="rounded-2xl mx-auto w-full max-w-md h-44 object-cover"></img>
            <h4 className="font-bold text-xl">Oops! This page is off the menu.</h4>
            <p className="text-[#A47755] text-sm">Looks like this page isn't being served.</p>

            <Link to="/" className="bg-[#43251C] text-white p-4 self-center rounded-4xl mt-6 w-full flex justify-center gap-2 transition-colors duration-200
                               hover:bg-[#A47755]
                             focus-visible:outline-2
                            focus-visible:outline-[#A47755]
                              focus-visible:outline-offset-4
                              focus-visible:rounded-sm 
                              max-w-xs
                              mx-auto" >Back to home</Link>
            <p className="text-[#A47755] text-sm">Maybe a little coffee break?</p>
        </article>
    )
}
export default Undefined