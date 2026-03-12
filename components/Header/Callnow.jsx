import { Phone } from "lucide-react"

export const Callnow = ({style}) => {
    return(
        <div className={`flex items-center gap-4 ${style}`}>
            <Phone strokeWidth={1} className="w-[30px] h-[30px]" />
            <div className="flex flex-col">
                <span className="text-sm font-[400] text-[#666666]">Call now</span>
                <a href="tel:021-111-11-55-66" className="text-[15px] font-[700]">021-111-11-55-66</a>
            </div>
        </div>
    )
}