import { User } from "lucide-react"

export const LoginButton = ({style}) => {
    return(
        <a href="/account/login" className={`flex items-center gap-4 ${style}`}>
            <User strokeWidth={1} className="w-[30px] h-[30px]" />
                <a className="text-[15px] leading-[15px] font-[700]">Log in <br /> Register</a>
        </a>
    )
}