import { useRef } from "react"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

// eslint-disable-next-line react/prop-types
const Stairs = ({ locationKey, onCover, onComplete }) => {
  const stairParentRef = useRef(null)

  useGSAP(function(){
    const tl=gsap.timeline({
      onComplete,
    })

    tl.set(stairParentRef.current, {
      display: 'block',
    })

    tl.from('.stair', {
      height:0,
      stagger:{
      amount:-0.25,}
    })

    tl.call(onCover)

    tl.to('.stair',{
      y:'100%',
      stagger:{
        amount:-0.25,
      }
    })

    tl.to(stairParentRef.current,{
      display:'none'
    })

    tl.to('.stair',{
      y:'0%',
    })
  }, [locationKey])

  return (
      <div ref={stairParentRef} className='fixed top-0 left-0 z-[9999] hidden h-screen w-full'>
        <div className='h-full w-full flex '>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
        <div className='stair h-full w-1/5 bg-black'></div>
      </div>
      </div>
  )
}

export default Stairs
