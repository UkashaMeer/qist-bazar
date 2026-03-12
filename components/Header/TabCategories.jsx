import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { menusItems } from "./Menuitems"

export const TabCategories = () => {
    return(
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
    )
}