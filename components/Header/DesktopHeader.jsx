import { Callnow } from "./Callnow"
import { Cart } from "./Cart"
import { HamBurgerMenu } from "./HamburgerMenu"
import { LoginButton } from "./LoginButton"
import { Logo } from "./Logo"
import { SearchComponent } from "./SearchComponent"
import { UserMenu } from "./UserMenu"
import { VenderOrderLinks } from "./VenderOrderLinks"

export const DesktopHeader = () => {
    return (
        <header className="w-full">
            <div className="w-full flex items-center justify-between gap-26 py-6 px-12 h-[80px] border-b border-1 border-solid border-[#ccc]">
                <div className="flex items-center flex-1">
                    <Logo style={`max-w-[17%]`} />
                    <HamBurgerMenu />
                    <SearchComponent search_content="Search" />
                </div>
                <div className="flex items-center gap-12">
                    <Callnow />
                    <Cart />
                    <LoginButton />
                </div>
            </div>
            <div className="w-full bg-[#F0F0F0] flex items-center justify-between">
                <UserMenu />
                <VenderOrderLinks />
            </div>
        </header>
    )
}