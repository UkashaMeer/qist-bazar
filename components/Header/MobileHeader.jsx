import { Search } from "lucide-react"
import { Cart } from "./Cart"
import { Logo } from "./Logo"
import { SearchComponent } from "./SearchComponent"
import { MobileMenu } from "./MobileMenu"
import { MobileBottomMenu } from "./MobileBottomMenu"
import { MobileTopBar } from "./MobileTopBar"

export const MobileHeader = () => {
    return (
        <header className="w-full">
            <MobileTopBar />
            <div className="w-full flex flex-col items-center justify-between gap-6 p-4 border-b border-1 border-solid border-[#ccc]">
                <div className="flex items-center justify-between w-full">
                    <Logo style={`w-[17%] max-[768px]:!w-[180px] `} />
                    <Cart />
                </div>
                <div className="flex items-center justify-between max-[678px]:gap-4 gap-12 w-full">
                    <MobileMenu />
                    <SearchComponent search_content={<Search size={50} strokeWidth={1} />} search_style="rounded-none" />
                </div>
            </div>
            <MobileBottomMenu />
        </header>
    )
}