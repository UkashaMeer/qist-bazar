import { useRouter } from "next/navigation";

export const Logo = ({ style }) => {

    const router = useRouter();

    return (
        <img onClick={() => router.push("/")} className={`${style} cursor-pointer`} src="/logo.png" alt="" />
    )
}