import { House, Logs, Search, User } from "lucide-react"
import Link from "next/link"
import { BottomMenuCategoriesMenu } from "./BottomMenuCategoriesMenu"
import { useState } from "react"
import { SearchSidebar } from "./SearchSidebar"

export const MobileBottomMenu = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [openSearchSidebar, setOpenSearchSidebar] = useState(false)
  return (
    <>
    <div className={`hidden max-[768px]:flex w-full bg-white absolute bottom-0 left-0 border-t border-1 border-[#ccc] p-2`}>
        <div className="w-full flex items-center justify-center gap-8 max-[330px]:gap-4">
            <Link href='/' className="flex flex-col items-center text-sm text-black" >
                <House strokeWidth={1} color="black" />
                <span>Home</span>
            </Link>
            <Link href='' onClick={() => setMenuOpen(true)} className="flex flex-col items-center text-sm text-black" >
                <Logs strokeWidth={1} />
                <span>Categories</span>
            </Link>
            <Link href='/' className="flex flex-col items-center text-sm text-black" onClick={() => setOpenSearchSidebar(true)} >
                <Search strokeWidth={1} />
                <span>Search</span>
            </Link>
            <Link href='/account/login' className="flex flex-col items-center text-sm text-black" >
                <User strokeWidth={1} />
                <span>Account</span>
            </Link>
        </div>
    </div>
    <BottomMenuCategoriesMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    <SearchSidebar openSearchSidebar={openSearchSidebar} setOpenSearchSidebar={setOpenSearchSidebar} />
    </>
  )
}
