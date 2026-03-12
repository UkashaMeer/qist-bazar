import { useEffect, useState } from "react"

const images = [
    '/slide1.webp',
    '/slide2.jpg',
    '/slide3.jpg',
    '/slide4.webp',
    '/slide5.webp',
    '/slide6.webp',
]

export const Slider = () => {
    
    const [currentState, setCurrentState] = useState(0) 
    const totalSlides = 6
    
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentState(prev => prev === totalSlides - 1 ? 0 : prev + 1)
        } , 3000)

        return () => clearInterval(timer)
    } ,[])

  return (
    <div className="h-[70vh] max-[768px]:h-[30vh] flex flex-nowrap relative overflow-hidden">
        {
            images.map((item, index) => (
                <img src={item} style={{left: (index - currentState) * 100 + 'vw'}} className={`w-[100vw] absolute top-0 h-full shrink-0 max-[678px]:object-cover transition-all duration-1000`} alt="" />
            ))
        }
        <div className="flex items-center gap-2 absolute bottom-2 left-[50%] translate-x-[-50%] z-40">
            {
                Array.from({length: totalSlides}).map((_, index) => (
                    <span style={{backgroundColor: currentState == index ? '#1D34A5' : '#B2B2B2'}} className={`w-[10px] h-[10px] cursor-pointer z-70 rounded-full`} onClick={() => setCurrentState(index)}></span>
                ))
            }
        </div>
    </div>
  )
}
