import { useEffect, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { Link } from 'react-router-dom'
import HachiLogo from './HachiLogo'

const menuItems = [
  { label: 'Work', hoverText: 'Find Jobs', path: '/projects' },
  { label: 'Agency', hoverText: 'Book Japan', path: '/agence' },
  { label: 'Contact Us', hoverText: 'Plan With Us' },
  { label: 'Blog', hoverText: 'Japan Notes' },
]

const marqueeImages = [
  'https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=640&q=80',
  'https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=640&q=80',
]

// eslint-disable-next-line react/prop-types
const Fullscreennav = ({ isOpen, onClose }) => {
  const navRef = useRef(null)
  const stairParentRef = useRef(null)
  const contentRef = useRef(null)
  const isClosingRef = useRef(false)

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useGSAP(function () {
    if (!isOpen) {
      gsap.set(navRef.current, { display: 'none' })
      gsap.set(contentRef.current, { autoAlpha: 0 })
      return
    }

    const tl = gsap.timeline()

    tl.set(navRef.current, {
      display: 'block',
    })
    tl.set(contentRef.current, {
      autoAlpha: 0,
      y: 0,
    })
    tl.set('.nav-link', {
      autoAlpha: 0,
      rotateX: -92,
      transformOrigin: 'top center',
      transformPerspective: 1200,
      yPercent: -8,
    })
    tl.set(stairParentRef.current, {
      display: 'block',
    })
    tl.set('.nav-stair', {
      y: '0%',
    })
    tl.fromTo('.nav-stair', {
      height: 0,
    }, {
      height: '100%',
      stagger: {
        amount: -0.25,
      },
    })
    tl.set(contentRef.current, {
      autoAlpha: 1,
    })
    tl.to('.nav-stair', {
      y: '100%',
      stagger: {
        amount: -0.25,
      },
    })
    tl.set(stairParentRef.current, {
      display: 'none',
    })
    tl.set('.nav-stair', {
      y: '0%',
    })
    tl.to('.nav-link', {
      autoAlpha: 1,
      rotateX: 0,
      yPercent: 0,
      duration: 0.9,
      stagger: 0.11,
      ease: 'back.out(1.15)',
    }, '-=0.15')
  }, { scope: navRef, dependencies: [isOpen] })

  const handleClose = () => {
    if (isClosingRef.current) return

    const q = gsap.utils.selector(navRef)
    isClosingRef.current = true

    gsap.timeline({
      defaults: {
        ease: 'power2.inOut',
      },
      onComplete: onClose,
    })
      .to(q('.nav-link'), {
        autoAlpha: 0,
        rotateX: -78,
        yPercent: -8,
        transformOrigin: 'top center',
        transformPerspective: 1200,
        duration: 0.32,
        stagger: 0.04,
        ease: 'power2.in',
      })
      .to(contentRef.current, {
        autoAlpha: 0,
        duration: 0.15,
      }, '-=0.15')
      .set(stairParentRef.current, {
        display: 'block',
      })
      .set(q('.nav-stair'), {
        y: '0%',
        height: 0,
      })
      .fromTo(q('.nav-stair'), {
        height: 0,
      }, {
        height: '100%',
        stagger: {
          amount: -0.25,
        },
      })
      .to(q('.nav-stair'), {
        y: '100%',
        stagger: {
          amount: -0.25,
        },
      })
      .set(stairParentRef.current, {
        display: 'none',
      })
      .set(q('.nav-stair'), {
        y: '0%',
      })
      .add(() => {
        isClosingRef.current = false
      })
  }

  return (
    <div ref={navRef} id="fullscreennav" className='fixed inset-0 z-[999] hidden h-screen h-dvh w-full overflow-hidden text-white'>

      <div className='fixed h-screen h-dvh w-full '>
        <div ref={stairParentRef} className='fixed top-0 left-0 z-[9999] hidden h-screen h-dvh w-full'>
          <div className='h-full w-full flex '>
            <div className='nav-stair h-full w-1/5 bg-black'></div>
            <div className='nav-stair h-full w-1/5 bg-black'></div>
            <div className='nav-stair h-full w-1/5 bg-black'></div>
            <div className='nav-stair h-full w-1/5 bg-black'></div>
            <div className='nav-stair h-full w-1/5 bg-black'></div>
          </div>
        </div>
      </div>


      <div ref={contentRef} className='relative flex h-screen h-dvh w-full flex-col overflow-hidden bg-black'>
        <div className="flex h-20 w-full shrink-0 justify-between p-4 items-start sm:h-28 sm:p-5">
          <HachiLogo className="h-14 w-14 sm:h-18 sm:w-18" />
        </div>

        <button onClick={handleClose} className='absolute right-4 top-4 h-12 w-12 cursor-pointer sm:right-5 sm:top-5 sm:h-18 sm:w-18' aria-label='Close menu'>
          <span className='absolute left-1/2 top-0 h-12 w-1.5 -translate-x-1/2 -rotate-45 origin-center bg-[#D3FD50] sm:h-18 sm:w-2'></span>
          <span className='absolute left-1/2 top-0 h-12 w-1.5 -translate-x-1/2 rotate-45 origin-center bg-[#D3FD50] sm:h-18 sm:w-2'></span>
        </button>

        <div className='flex min-h-0 flex-1 flex-col justify-end pb-6 [perspective:1200px] sm:pb-10'>
          {menuItems.map((item, index) => {
            const rowClassName = `link nav-link relative flex h-[clamp(4.25rem,16vh,9rem)] shrink-0 items-center justify-center overflow-hidden border-t-1 border-white [backface-visibility:hidden] ${index === menuItems.length - 1 ? 'border-b-1' : ''}`
            const rowContent = (
              <>
                <h1 className='font-[font2] text-[clamp(2.35rem,11vw,8rem)] uppercase leading-none text-center sm:text-[clamp(4.5rem,7vw,8rem)]'>{item.label}</h1>
                <div className='moveLink absolute bg-[#D3FD50] text-black flex top-0'>
                  {[0, 1].map((group) => (
                    <div key={group} className='moveX flex items-center'>
                      <h2 className='whitespace-nowrap font-[font2] text-[clamp(2.35rem,11vw,8rem)] uppercase leading-none text-center sm:text-[clamp(4.5rem,7vw,8rem)]'>{item.hoverText}</h2>
                      <img className='h-20 w-48 rounded-full shrink-0 object-cover sm:h-36 sm:w-96' src={marqueeImages[0]} alt="" />
                      <h2 className='whitespace-nowrap font-[font2] text-[clamp(2.35rem,11vw,8rem)] uppercase leading-none text-center sm:text-[clamp(4.5rem,7vw,8rem)]'>{item.hoverText}</h2>
                      <img className='h-20 w-48 rounded-full shrink-0 object-cover sm:h-36 sm:w-96' src={marqueeImages[1]} alt="" />
                    </div>
                  ))}
                </div>
              </>
            )

            if (item.path) {
              return (
                <Link key={item.label} to={item.path} onClick={handleClose} className={rowClassName}>
                  {rowContent}
                </Link>
              )
            }

            return (
              <div key={item.label} className={rowClassName}>
                {rowContent}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Fullscreennav
