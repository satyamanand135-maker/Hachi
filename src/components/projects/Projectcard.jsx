import React from 'react'

// eslint-disable-next-line react/prop-types
const Projectcard = ({ image1, image2, isPriority }) => {
    const loading = isPriority ? 'eager' : 'lazy'
    const fetchPriority = isPriority ? 'high' : 'auto'

    return (
        <>
            <div className='group relative h-1/2 min-h-0 w-full overflow-hidden rounded-none transition-all duration-300 hover:rounded-[18px] sm:h-full sm:min-w-0 sm:flex-1 sm:hover:rounded-[36px]'>
                <img
                    className='h-full w-full object-cover'
                    src={image1}
                    alt=""
                    loading={loading}
                    decoding="async"
                    fetchPriority={fetchPriority}
                />
                <div className='absolute left-0 top-0 flex h-full w-full items-center justify-center bg-black/5 opacity-0 transition-all group-hover:opacity-100'>
                    <h2 className='rounded-full border-2 border-white px-3 py-1 font-[font1] text-[clamp(1rem,5vw,1.875rem)] uppercase leading-none text-white sm:px-4 sm:py-2'>Find Job</h2>
                </div>
            </div>


            <div className='group relative h-1/2 min-h-0 w-full overflow-hidden rounded-none transition-all duration-300 hover:rounded-[18px] sm:h-full sm:min-w-0 sm:flex-1 sm:hover:rounded-[36px]'>
                <img
                    className='h-full w-full object-cover'
                    src={image2}
                    alt=""
                    loading={loading}
                    decoding="async"
                    fetchPriority={fetchPriority}
                />
                <div className='absolute left-0 top-0 flex h-full w-full items-center justify-center bg-black/5 opacity-0 transition-all group-hover:opacity-100'>
                    <h2 className='rounded-full border-2 border-white px-3 py-1 font-[font1] text-[clamp(1rem,5vw,1.875rem)] uppercase leading-none text-white sm:px-4 sm:py-2'>Apply Now</h2>
                </div>
            </div>

        </>
    )
}

export default React.memo(Projectcard)
