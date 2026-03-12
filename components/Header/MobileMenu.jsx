import { Menu, X } from "lucide-react"
import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TabMenu } from "./TabMenu"
import { TabCategories } from "./TabCategories"

export const MobileMenu = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    return(
       
        <>
        {/* Menu */}
       <Menu 
            size="32px" 
            strokeWidth="1px"
            className="cursor-pointer text-black"
            onClick={() => setMenuOpen(true)}
        />

        {/* Sidebar */}
        <main className={`absolute h-screen overflow-y-auto w-[85%] z-90 bg-white border-r border-1 border-[#ccc] p-0 top-0 transition-all ${menuOpen ? 'left-0' : 'left-[-100%]'}`}>
            <Tabs defaultValue="menu" className="w-full">
                <TabsList className='bg-[#172B8A] w-full rounded-none p-0'>
                    <TabsTrigger className='rounded-none text-white font-[600] text-[16px] cursor-pointer' value="menu">MENU</TabsTrigger>
                    <TabsTrigger className='rounded-none text-white font-[600] text-[16px] cursor-pointer' value="category">CATEGORIES</TabsTrigger>
                </TabsList>
                <TabsContent value="menu">
                    <TabMenu />
                </TabsContent>
                <TabsContent value="category">
                    <TabCategories />
                </TabsContent>
            </Tabs>
        </main>

        {
            menuOpen && (
                <button onClick={() => setMenuOpen(false)} className="bg-[#172B8A] text-white p-2 absolute top-2 right-2 z-90">
                    <X strokeWidth={1} />
                </button>
            )
        }

        </>
        

    )
}