import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "../ui/button"

export const SearchComponent = ({search_content, search_style}) => {
    return(
        <div className="ml-8 flex items-stretch w-full max-sm:ml-0">
            
            {/* Select */}
            <Select>
            <SelectTrigger className="max-[768px]:hidden w-auto border-1 py-[21px] text-md border-solid outline-none focus:outline-none focus:!shadow-none focus:border-[#1D34A5] rounded-none">
                <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent className="rounded-none p-0 h-[40vh] max-[768px]:hidden">
                <SelectGroup className="p-0">
                <SelectItem className="rounded-none" value="all">All</SelectItem>
                <SelectItem className="rounded-none" value="Samsung">Samsung</SelectItem>
                <SelectItem className="rounded-none" value="Infinix">Infinix</SelectItem>
                <SelectItem className="rounded-none" value="Realme">Realme</SelectItem>
                <SelectItem className="rounded-none" value="Sparx">Sparx</SelectItem>
                <SelectItem className="rounded-none" value="Tecno">Tecno</SelectItem>
                <SelectItem className="rounded-none" value="Vivo">Vivo</SelectItem>
                <SelectItem className="rounded-none" value="Honor">Honor</SelectItem>
                <SelectItem className="rounded-none" value="Oppo">Oppo</SelectItem>
                <SelectItem className="rounded-none" value="Villaon">Villaon</SelectItem>
                <SelectItem className="rounded-none" value="Itel">Itel</SelectItem>
                <SelectItem className="rounded-none" value="Huawei">Huawei</SelectItem>
                <SelectItem className="rounded-none" value="Iphone">Iphone</SelectItem>
                <SelectItem className="rounded-none" value="Sego">Sego</SelectItem>
                <SelectItem className="rounded-none" value="HP">HP</SelectItem>
                <SelectItem className="rounded-none" value="Dell">Dell</SelectItem>
                <SelectItem className="rounded-none" value="Lenovo">Lenovo</SelectItem>
                <SelectItem className="rounded-none" value="Fujitsu">Fujitsu</SelectItem>
                <SelectItem className="rounded-none" value="Monitor">Monitor</SelectItem>
                <SelectItem className="rounded-none" value="Acer">Acer</SelectItem>
                <SelectItem className="rounded-none" value="Dawlance">Dawlance</SelectItem>
                <SelectItem className="rounded-none" value="Haier">Haier</SelectItem>
                </SelectGroup>
            </SelectContent>
            </Select>
            
            <input type="text" className="border-1 border-solid border-[#e1e1e1] outline-none border-l-0 px-2 max-sm:border-l-1 max-sm:w-full max-sm:min-w-auto min-w-[350px] text-sm" placeholder="I am looking for..." />

            <Button className={`rounded-l-none py-[22px] px-[30px] font-semibold ${search_style}`}>{search_content}</Button>

        </div>
    )
}