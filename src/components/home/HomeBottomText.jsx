import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const getTokyoTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tokyo",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date())

const HomeBottomText = () => {
  const [tokyoTime, setTokyoTime] = useState(getTokyoTime)

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setTokyoTime(getTokyoTime())
    }, 1000)

    return () => window.clearInterval(timerId)
  }, [])

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3 pb-4 font-[font2] text-white sm:px-4">
      <p className="pointer-events-auto mb-5 ml-auto max-w-[17rem] text-left text-[clamp(0.78rem,2.6vw,1.1rem)] font-bold leading-[1.25] sm:absolute sm:bottom-[25vh] sm:right-6 sm:mb-0 sm:max-w-[18rem] sm:leading-[1.35]">
        Plan Japan from anywhere in the world with handpicked flights, hotels,
        complete guides and smart trip options. Explore part-time jobs and local
        opportunities through the Work page, built to connect travel, career and
        daily life in one clear path.
      </p>

      <div className="pointer-events-auto flex flex-wrap items-end justify-center gap-2 sm:gap-6">
        <div className="order-3 mt-2 flex w-full items-center justify-center gap-2 text-[clamp(0.78rem,2.8vw,1.6rem)] font-bold uppercase sm:absolute sm:bottom-1 sm:left-4 sm:order-none sm:mt-0 sm:w-auto sm:justify-start sm:gap-3">
          <span className="relative grid size-7 place-items-center rounded-full border-2 border-white sm:size-9">
            <span className="absolute h-full w-0.5 bg-white" />
            <span className="absolute h-0.5 w-full bg-white" />
            <span className="absolute h-full w-[55%] rounded-full border-x-2 border-white" />
          </span>
          <span>Tokyo_{tokyoTime}</span>
        </div>

        <Link
          to="/projects"
          className="rounded-full border-[3px] border-white px-4 py-1 text-[clamp(2rem,10vw,8rem)] uppercase leading-[0.9] transition-colors hover:border-[#D3FD50] hover:text-[#D3FD50] sm:px-8 sm:text-[clamp(3rem,7vw,8rem)]"
        >
          Work
        </Link>
        <Link
          to="/agence"
          className="rounded-full border-[3px] border-white px-4 py-1 text-[clamp(2rem,10vw,8rem)] uppercase leading-[0.9] transition-colors hover:border-[#D3FD50] hover:text-[#D3FD50] sm:px-8 sm:text-[clamp(3rem,7vw,8rem)]"
        >
          Agency
        </Link>
      </div>
    </div>
  )
}

export default HomeBottomText
