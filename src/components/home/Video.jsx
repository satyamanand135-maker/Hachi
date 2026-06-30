import { useEffect, useRef } from "react"
import videoSrc from "../../assets/japanvideo/Screen Recording 2026-06-25 210449.mp4"

const playbackRate = 1.25

// eslint-disable-next-line react/prop-types
const Video = ({ variant = "background" }) => {
  const videoRef = useRef(null)
  const isInline = variant === "inline"
  const wrapperClassName = isInline
    ? "mx-[1.5vw] inline-flex h-[clamp(2.25rem,5.2vw,6rem)] w-[clamp(6.5rem,18vw,22rem)] shrink-0 items-center justify-center overflow-hidden rounded-full bg-black align-middle sm:mx-[2vw]"
    : "absolute inset-0 h-screen h-dvh w-full overflow-hidden"
  const videoClassName = isInline
    ? "h-full w-full rounded-full object-cover"
    : "block h-full w-full object-cover"

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = playbackRate
    }
  }, [])

  return (
    <div className={wrapperClassName}>
      <video
        ref={videoRef}
        className={videoClassName}
        autoPlay
        loop
        muted
        playsInline
        onLoadedMetadata={(event) => {
          event.currentTarget.playbackRate = playbackRate
        }}
        src={videoSrc}
      />
    </div>
  )
}

export default Video
