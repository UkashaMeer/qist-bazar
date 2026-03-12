"use client"
import { ChevronDown } from "lucide-react"
import { useState } from "react"

export const UserMenu = () => {
    const [isOpenMenu, SetIsMenuOpen] = useState(false)
    return(
        <ul className="flex items-center gap-8 py-3 px-12">
            <li><a href="" className="uppercase text-[16px] font-[600] hover:text-[#1334a5]">Home</a></li>
            <li><a href="" className="uppercase text-[16px] font-[600] hover:text-[#1334a5]">Shop</a></li>
            <li className="relative">
                <a className="cursor-pointer uppercase text-[16px] font-[600] hover:text-[#1334a5] flex" onClick={() => SetIsMenuOpen((prev) => !prev)}>
                    Pages
                    <ChevronDown strokeWidth={1} color="#898c94" />
                </a>
                <ul className={`ul ${isOpenMenu ? 'opacity-100' : 'opacity-0'} absolute border-1 border-solid border-[#d3d3d3] w-[250px] text-sm top-[36px] bg-white p-6 flex flex-col gap-2`}>
                    <span className="text-[16px] font-[600]">Basic pages</span>
                    <li><a className="text-sm hover:text-[#1d34a5]" href="/press-blog">Press & Blog</a></li>
                    <li><a className="text-sm hover:text-[#1d34a5]" href="/contact">Contact</a></li>
                    <li><a className="text-sm hover:text-[#1d34a5]" href="/faqs">FAQs</a></li>
                    <li><a className="text-sm hover:text-[#1d34a5]" href="/privacy-policy">Privacy Policy</a></li>
                </ul>
            </li>
            <li><a href="" className="uppercase text-[16px] font-[600] hover:text-[#1334a5]">Payment Method</a></li>
            <li><a href="" className="uppercase text-[16px] font-[600] hover:text-[#1334a5]">Stores</a></li>
        </ul>
    )
}