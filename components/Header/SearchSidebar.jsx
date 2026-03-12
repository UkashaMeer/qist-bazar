import { Search, X } from "lucide-react"
import { SearchComponent } from "./SearchComponent"

export const SearchSidebar = ({openSearchSidebar, setOpenSearchSidebar}) => {
    return(
        <main className={`absolute h-screen overflow-y-auto w-full z-90 bg-white border-r border-1 border-[#ccc] p-0 top-0 transition-all ${openSearchSidebar ? 'left-0' : 'left-[-150%]'}`}>
            <div className="bg-[#172B8A] text-white flex items-center justify-between gap-4 p-4">
                <span className="text-[16px] uppercase font-[600]">Search</span>
                <X className="cursor-pointer" strokeWidth={1} onClick={() => setOpenSearchSidebar(false)} />
            </div>
            <div className="p-4">
                <SearchComponent search_content={<Search />} search_style='rounded-none' />
            </div>
        </main>
    )
}