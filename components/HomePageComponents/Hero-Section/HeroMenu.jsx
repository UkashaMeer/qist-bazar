import { useState } from "react"
import { menusItems } from "../../Header/Menuitems"
import { ChevronRight } from "lucide-react"

export const HeroMenu = () => {
    const [hoveredItem, setHoveredItem] = useState(null)

    return(
        <ul className={`flex flex-col transition-all absolute border-1 border-solid border-[#d3d3d3] w-[250px] text-sm left-[7vw] top-[20.3vh] bg-white z-10 max-[1167px]:hidden`}>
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
    )
}