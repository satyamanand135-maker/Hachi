import Video from "./Video"

const HomeHeroText = () => {
  return (
    <div className="relative mx-auto flex w-full max-w-[94vw] flex-1 flex-col items-center justify-start pt-16 text-center font-[font1] uppercase text-white sm:max-w-[90vw] sm:pt-10 lg:max-w-[82vw] lg:pt-3">
      <div className="whitespace-nowrap text-[clamp(2.65rem,12vw,13rem)] leading-[0.88] sm:text-[clamp(4.8rem,8.5vw,13rem)] sm:leading-[0.82]">
        Japan trips
      </div>

      <div className="flex items-center justify-center whitespace-nowrap text-[clamp(2.65rem,12vw,13rem)] leading-[0.88] sm:text-[clamp(4.8rem,8.5vw,13rem)] sm:leading-[0.82]">
        jobs
        <Video variant="inline" />
        travel
      </div>

      <div className="relative whitespace-nowrap text-[clamp(2.65rem,12vw,13rem)] leading-[0.88] sm:text-[clamp(4.8rem,8.5vw,13rem)] sm:leading-[0.82]">
        <span className="creative-word relative z-10">made easy</span>
        <svg
          className="creative-draw pointer-events-none absolute left-1/2 top-1/2 z-0 h-[0.9em] w-[1.9em]"
          viewBox="0 0 190 90"
          aria-hidden="true"
        >
          <ellipse
            className="creative-draw-line"
            cx="95"
            cy="45"
            rx="88"
            ry="34"
            pathLength="1"
          />
          <ellipse
            className="creative-draw-dot-path"
            cx="95"
            cy="45"
            rx="88"
            ry="34"
            pathLength="1"
          />
          <circle className="creative-draw-dot" r="5" />
        </svg>
      </div>
    </div>
  )
}

export default HomeHeroText
