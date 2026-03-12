import { Hero } from "./Hero-Section/Hero"
import { UserBenefits } from "./UserBenefits"
import { TopCategories } from "./TopCategories"
import { DealsOfTheDay } from "./DealsOfTheDay"

export const HomePage = () => {
    return (
        <>
            <Hero />
            <UserBenefits />
            <TopCategories />
            <DealsOfTheDay />
        </>
    )
}