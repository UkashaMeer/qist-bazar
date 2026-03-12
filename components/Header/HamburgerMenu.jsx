"use client"

import { ChevronRight, Link, Menu } from "lucide-react"
import { useState } from "react"
import { menusItems } from "./Menuitems"

export const HamBurgerMenu = () => {
    const [isMenuOpen, SetIsMenuOpen] = useState(false)
    const [hoveredItem, setHoveredItem] = useState(null)

    return(
        <div 
            className={`relative ml-10 h-full w-full`}
        >

            <Menu 
                width="100%" 
                size="32px" 
                strokeWidth="1px"
                className="cursor-pointer text-black"             
                onClick={() => {
                    SetIsMenuOpen((prev) => !prev)
                }}
                onMouseLeave={() => {
                    setHoveredItem(null)
                }} 
            />
                <ul className={`${isMenuOpen ? 'opacity-100 block' : 'opacity-0 hidden'} transition-all absolute border-1 border-solid border-[#d3d3d3] w-[250px] text-sm left-[-70%] top-[55px] bg-white z-20 ul`}>
                    {
                        menusItems.map((item, index) => (
                            <li 
                                key={index}
                                onMouseEnter={() => setHoveredItem(index)}
                                onMouseLeave={() => setHoveredItem(null)}
                                className="flex items-center justify-between px-2 py-[2px] text-[#898c94] hover:text-[#1D34A5] cursor-pointer hover:bg-[#f1f3f7] z-10 relative"
                            >
                                <a href={item.url} className="text-black">{item.title}</a>
                                
                                {item.subItems && item.subItems.length > 0 && <ChevronRight width="18px" className="" />}
                                
                                {item.subItems && item.subItems.length > 0 && (
                                    <ul className={`${hoveredItem === index ? 'block' : 'hidden'} absolute left-[100%] top-[0%] border-1 border-solid border-[#d3d3d3] w-[250px] text-sm bg-white`}>
                                        {
                                            item.subItems.map((subItem, subIndex) => (
                                                <li key={subIndex} className="flex items-center justify-between px-2 py-[2px] text-[#898c94] hover:text-[#1D34A5] cursor-pointer hover:bg-[#f1f3f7]">
                                                    <a href={subItem.url} className="text-black">{subItem.title}</a>
                                                </li>
                                            ))
                                        }
                                    </ul>
                                )
                                }
                            </li>
                        ))
                    }
                </ul>
        </div>
    )
}