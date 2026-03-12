import { ChevronDown } from "lucide-react"
import { useState } from "react"

export const TabMenu = () => {
    const [isOpenMenu, SetIsMenuOpen] = useState(false)
    return(
        <ul className="flex flex-col items-start gap-8 px-8 py-4 z-[999]">
            <li><a href="#" className="text-[16px] font-[400] hover:text-[#1334a5]">Home</a></li>
            <li><a href="#" className="text-[16px] font-[400] hover:text-[#1334a5]">Shop</a></li>
            <li className="relative">
                <a className="cursor-pointer text-[16px] font-[400] hover:text-[#1334a5] flex" onClick={() => SetIsMenuOpen((prev) => !prev)}>
                    Pages
                    <ChevronDown strokeWidth={1} color="#898c94" />
                </a>
                <ul className={`${isOpenMenu ? 'flex' : 'hidden'} w-full text-sm bg-white flex-col gap-8 mt-6`}>
                    <li><a className="text-sm text-gray-700 hover:text-[#1d34a5]" href="/press-blog">Press & Blog</a></li>
                    <li><a className="text-sm text-gray-700 hover:text-[#1d34a5]" href="/contact">Contact</a></li>
                    <li><a className="text-sm text-gray-700 hover:text-[#1d34a5]" href="/faqs">FAQs</a></li>
                    <li><a className="text-sm text-gray-700 hover:text-[#1d34a5]" href="/privacy-policy">Privacy Policy</a></li>
                </ul>
            </li>
            <li><a href="#" className="text-[16px] font-[400] hover:text-[#1334a5]">Payment Method</a></li>
            <li><a href="#" className="text-[16px] font-[400] hover:text-[#1334a5]">Stores</a></li>
        </ul>
    )
}