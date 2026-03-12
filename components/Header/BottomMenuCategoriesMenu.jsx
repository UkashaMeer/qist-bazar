import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { menusItems } from "./Menuitems"
import { X } from "lucide-react"

export const BottomMenuCategoriesMenu = ({menuOpen, setMenuOpen}) => {
    return(
        <main className={`absolute h-screen overflow-y-auto w-[85%] z-90 bg-white border-r border-1 border-[#ccc] p-0 top-0 transition-all ${menuOpen ? 'left-0' : 'left-[-100%]'}`}>
            <div className="bg-[#172B8A] text-white flex items-center justify-between gap-4 p-4">
                <span className="text-[16px] uppercase font-[600]">Categories</span>
                <X className="cursor-pointer" onClick={() => setMenuOpen(false)} strokeWidth={1} />
            </div>
            <div className="px-4 py-2">
                <Accordion type="single" collapsible>
                    {
                        menusItems.map((item, index) => (
                            <AccordionItem className={`pb-6 border-none`} value={`item-${index}`} key={index}>
                                <AccordionTrigger className='no-underline text-[14px] font-[400]'>{item.title}</AccordionTrigger>
                                <AccordionContent>
                                    <ul className="pt-4 px-6 flex flex-col gap-4">
                                        {
                                            item.subItems.map((subItem, subIndex) => (
                                                <li key={subIndex} className={`hover:text-[#172B8A]`}><a href={subItem.url}>{subItem.title}</a></li>
                                            ))
                                        }
                                    </ul>
                                </AccordionContent>
                            </AccordionItem>
                        ))
                    }
                </Accordion>
            </div>
        </main>
    )
}