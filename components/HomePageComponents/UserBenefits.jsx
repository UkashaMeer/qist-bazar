import { CreditCard, FilePenLine, RefreshCw, Rocket } from "lucide-react"

export const UserBenefits = () => {
    return(
        <section className="w-full flex items-center justify-between px-12 pt-12 pb-6">
            <div className="flex items-center justify-between w-full border-1 border-solid border-[#ccc] py-4 px-12 gap-8">
                <div className="flex items-center gap-4">
                    <Rocket size="40px" strokeWidth={1.2} color="#1D34A5" />
                    <span className="text-[18px] font-[500] leading-[22px]">Free Delivery</span>
                </div>
                <div className="flex items-center gap-4">
                    <RefreshCw size="40px" strokeWidth={1.2} color="#1D34A5" />
                    <span className="text-[18px] font-[500] leading-[22px]">Easy Verification Process</span>
                </div>
                <div className="flex items-center gap-4">
                    <CreditCard size="40px" strokeWidth={1.2} color="#1D34A5" />
                    <span className="text-[18px] font-[500] leading-[22px]">No Bank Account / Card Required</span>
                </div>
                <div className="flex items-center gap-4">
                    <FilePenLine size="40px" strokeWidth={1.2} color="#1D34A5" />
                    <span className="text-[18px] font-[500] leading-[22px]">No Documentation Charges</span>
                </div>
            </div>
        </section>
    )
}