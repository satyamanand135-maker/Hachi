import { useEffect, useMemo, useState } from 'react'
import { searchJobs } from '../services/jobs'

const cities = [
  {
    name: 'Tokyo',
    note: 'Fast nights, bright offices and easy first steps.',
    image: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=2200&q=88',
    cardImage: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Osaka',
    note: 'Warm streets, food culture and friendly teams.',
    image: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=2200&q=88',
    cardImage: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Kyoto',
    note: 'Calm workdays close to old lanes and temples.',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=2200&q=88',
    cardImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=82',
  },
  {
    name: 'Nagoya',
    note: 'Smart industry, steady roles and calm city energy.',
    image: 'https://images.unsplash.com/photo-1578469645742-46cae010e5d4?auto=format&fit=crop&w=2200&q=88',
    cardImage: 'https://images.unsplash.com/photo-1578469645742-46cae010e5d4?auto=format&fit=crop&w=900&q=82',
  },
]

const emptyApplication = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

const getJobPreview = (description = '') => {
  const cleanDescription = description
    .replace(/\s+/g, ' ')
    .replace(/仕事内容[:：]?/g, '')
    .replace(/MAIN RESPONSIBILITIES/gi, 'Responsibilities')
    .trim()

  if (cleanDescription.length <= 190) return cleanDescription

  return `${cleanDescription.slice(0, 190).trim()}...`
}

const Projects = () => {
  const [activeCity, setActiveCity] = useState(0)
  const [query, setQuery] = useState('english speaking')
  const [location, setLocation] = useState('Tokyo, Japan')
  const [jobType, setJobType] = useState('all')
  const [jobs, setJobs] = useState([])
  const [selectedJobId, setSelectedJobId] = useState('')
  const [application, setApplication] = useState(emptyApplication)
  const [submittedApplications, setSubmittedApplications] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem('hachiJobApplications') || '[]')
    } catch {
      return []
    }
  })
  const [status, setStatus] = useState('Search live jobs from real listings.')
  const [isLoading, setIsLoading] = useState(false)
  const [sentApplication, setSentApplication] = useState(null)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveCity((current) => (current + 1) % cities.length)
    }, 2000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    let shouldUpdate = true

    const loadFirstJobs = async () => {
      setIsLoading(true)
      setStatus('Loading live jobs for Tokyo...')

      try {
        const result = await searchJobs({ query: 'english speaking', location: 'Tokyo, Japan' })

        if (!shouldUpdate) return

        setJobs(result.jobs)
        setSelectedJobId(result.jobs[0]?.id || '')
        setStatus(result.message)
      } catch (error) {
        if (!shouldUpdate) return

        setJobs([])
        setSelectedJobId('')
        setStatus(error.message || 'Live job search is not available right now.')
      } finally {
        if (shouldUpdate) setIsLoading(false)
      }
    }

    loadFirstJobs()

    return () => {
      shouldUpdate = false
    }
  }, [])

  const visibleJobs = useMemo(() => {
    if (jobType === 'all') return jobs

    return jobs.filter((job) => job.type.toLowerCase().includes(jobType))
  }, [jobs, jobType])

  const selectedJob = useMemo(() => {
    return visibleJobs.find((job) => job.id === selectedJobId) || visibleJobs[0]
  }, [selectedJobId, visibleJobs])

  const currentCity = cities[activeCity]

  const handleSearch = async (event) => {
    event.preventDefault()
    setIsLoading(true)
    setStatus('Looking for roles that fit this city...')
    setSentApplication(null)

    try {
      const result = await searchJobs({ query, location })

      setJobs(result.jobs)
      setSelectedJobId(result.jobs[0]?.id || '')
      setStatus(result.message)
    } catch (error) {
      setJobs([])
      setSelectedJobId('')
      setStatus(error.message || 'Live job search is not available right now.')
    } finally {
      setIsLoading(false)
    }
  }

  const updateApplication = (field, value) => {
    setApplication((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const handleApply = (event) => {
    event.preventDefault()

    if (!selectedJob) {
      setStatus('Choose a job before sending your application.')
      return
    }

    const nextApplication = {
      id: `${selectedJob.id}-${Date.now()}`,
      applicant: application.name,
      email: application.email,
      phone: application.phone,
      message: application.message,
      job: selectedJob.title,
      company: selectedJob.company,
      location: selectedJob.location,
      sentAt: new Date().toISOString(),
    }
    const nextApplications = [nextApplication, ...submittedApplications].slice(0, 8)

    setSubmittedApplications(nextApplications)
    window.localStorage.setItem('hachiJobApplications', JSON.stringify(nextApplications))
    setSentApplication(nextApplication)
    setStatus(`Application details saved for ${selectedJob.title}. Continue on the employer listing to send it.`)
    setApplication(emptyApplication)

    if (selectedJob.url && selectedJob.url !== '#') {
      window.open(selectedJob.url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <main className='min-h-screen bg-[#05070c] text-white'>
      <section className='relative min-h-[100svh] overflow-hidden px-4 pb-8 pt-24 sm:px-8 lg:px-16'>
        {cities.map((city, index) => (
          <img
            key={city.name}
            src={city.image}
            alt={`${city.name} city view`}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
              index === activeCity ? 'opacity-80' : 'opacity-0'
            }`}
          />
        ))}
        <div className='absolute inset-0 bg-gradient-to-b from-black/40 via-[#05070c]/45 to-[#05070c]' />
        <div className='absolute inset-0 bg-[radial-gradient(circle_at_76%_36%,rgba(211,253,80,0.16),transparent_24%),radial-gradient(circle_at_20%_72%,rgba(255,255,255,0.12),transparent_22%)]' />

        <div className='relative z-10 mx-auto grid min-h-[calc(100svh-8rem)] max-w-7xl gap-8 lg:grid-cols-[1fr_28rem] lg:items-center'>
          <div className='flex min-h-[28rem] flex-col justify-center'>
            <p className='font-[font2] text-xs uppercase tracking-[0.28em] text-white/70'>Japan work finder</p>
            <h1 className='mt-4 font-[font2] text-[clamp(4.8rem,17vw,12rem)] uppercase leading-[0.78] tracking-normal'>
              {currentCity.name}
            </h1>
            <p className='mt-5 max-w-xl font-[font1] text-lg leading-7 text-white/82 sm:text-xl'>{currentCity.note}</p>
            <div className='mt-6 flex flex-wrap gap-2'>
              {cities.map((city, index) => (
                <button
                  key={city.name}
                  type='button'
                  onClick={() => {
                    setActiveCity(index)
                    setLocation(`${city.name}, Japan`)
                  }}
                  className={`rounded-full border px-4 py-2 font-[font2] text-xs uppercase tracking-[0.16em] transition-colors ${
                    index === activeCity
                      ? 'border-[#d3fd50] bg-[#d3fd50] text-black'
                      : 'border-white/24 bg-black/18 text-white/76 hover:border-white'
                  }`}
                >
                  {city.name}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSearch}
              className='mt-8 grid max-w-4xl gap-3 rounded-[1.5rem] border border-white/18 bg-white/10 p-3 backdrop-blur-md sm:grid-cols-[1fr_1fr_auto]'
            >
              <label className='rounded-2xl bg-black/28 px-4 py-3'>
                <span className='block font-[font2] text-[0.68rem] uppercase tracking-[0.18em] text-white/52'>Job</span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className='mt-1 w-full bg-transparent font-[font1] text-base text-white outline-none placeholder:text-white/34'
                  placeholder='English speaking'
                />
              </label>
              <label className='rounded-2xl bg-black/28 px-4 py-3'>
                <span className='block font-[font2] text-[0.68rem] uppercase tracking-[0.18em] text-white/52'>City</span>
                <input
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                  className='mt-1 w-full bg-transparent font-[font1] text-base text-white outline-none placeholder:text-white/34'
                  placeholder='Tokyo, Japan'
                />
              </label>
              <button
                type='submit'
                disabled={isLoading}
                className='rounded-2xl bg-[#d3fd50] px-6 py-4 font-[font2] text-sm uppercase tracking-[0.16em] text-black transition-colors hover:bg-white disabled:cursor-wait disabled:opacity-70'
              >
                {isLoading ? 'Searching' : 'Find jobs'}
              </button>
            </form>
            <p className='mt-4 max-w-2xl font-[font1] text-sm leading-6 text-white/68'>{status}</p>
          </div>

          <aside className='hidden rounded-[1.5rem] border border-white/18 bg-white/10 p-3 shadow-[0_30px_100px_rgba(0,0,0,0.35)] backdrop-blur-md lg:block'>
            <img
              src={currentCity.cardImage}
              alt={`${currentCity.name} street`}
              className='aspect-[4/5] w-full rounded-[1.15rem] object-cover'
            />
            <div className='mt-4 flex items-end justify-between gap-4 px-1 pb-1'>
              <div>
                <p className='font-[font2] text-xs uppercase tracking-[0.2em] text-[#d3fd50]'>{currentCity.name} openings</p>
                <p className='mt-2 font-[font1] text-sm leading-5 text-white/70'>Live listings and simple application steps in one place.</p>
              </div>
              <span className='font-[font2] text-4xl leading-none'>{String(activeCity + 1).padStart(2, '0')}</span>
            </div>
          </aside>
        </div>
      </section>

      <section className='mx-auto grid max-w-7xl gap-5 px-4 pb-16 sm:px-8 lg:grid-cols-[1fr_26rem] lg:px-16'>
        <div>
          <div className='mb-4 flex flex-wrap items-center justify-between gap-3'>
            <h2 className='font-[font2] text-[clamp(2rem,6vw,4.5rem)] uppercase leading-none'>Open roles</h2>
            <div className='flex rounded-full border border-white/14 bg-white/8 p-1 font-[font2] text-xs uppercase tracking-[0.14em]'>
              {['all', 'part', 'full'].map((type) => (
                <button
                  key={type}
                  type='button'
                  onClick={() => setJobType(type)}
                  className={`rounded-full px-4 py-2 transition-colors ${
                    jobType === type ? 'bg-white text-black' : 'text-white/64 hover:text-white'
                  }`}
                >
                  {type === 'part' ? 'Part time' : type === 'full' ? 'Full time' : 'All'}
                </button>
              ))}
            </div>
          </div>

          <div className='grid gap-3'>
            {visibleJobs.length > 0 ? visibleJobs.map((job) => (
              <button
                key={job.id}
                type='button'
                onClick={() => setSelectedJobId(job.id)}
                className={`grid min-h-[11rem] gap-4 overflow-hidden rounded-[1.25rem] border p-4 text-left transition-colors sm:grid-cols-[1fr_auto] ${
                  selectedJob?.id === job.id
                    ? 'border-[#d3fd50] bg-[#d3fd50] text-black'
                    : 'border-white/12 bg-white/[0.06] text-white hover:border-white/32'
                }`}
              >
                <span>
                  <span className='font-[font2] text-xs uppercase tracking-[0.18em] opacity-65'>{job.company} / {job.location}</span>
                  <span className='mt-2 block font-[font2] text-2xl uppercase leading-none'>{job.title}</span>
                  <span className='mt-3 block max-w-3xl font-[font1] text-sm normal-case leading-6 opacity-75'>
                    {getJobPreview(job.description)}
                  </span>
                </span>
                <span className='flex flex-wrap items-start gap-2 font-[font2] text-xs uppercase tracking-[0.12em] sm:justify-end'>
                  <span className='rounded-full border border-current px-3 py-1'>{job.type}</span>
                  <span className='rounded-full border border-current px-3 py-1'>{job.salary}</span>
                </span>
              </button>
            )) : (
              <div className='rounded-[1.25rem] border border-white/12 bg-white/[0.06] p-6'>
                <p className='font-[font2] text-2xl uppercase leading-none'>No live roles yet</p>
                <p className='mt-3 max-w-2xl font-[font1] text-sm leading-6 text-white/68'>
                  Add your RapidAPI JSearch key, or try another role and city. This page no longer shows mock jobs.
                </p>
              </div>
            )}
          </div>
        </div>

        <aside className='apply-panel h-fit max-h-[calc(100svh-7rem)] overflow-y-auto rounded-[1.5rem] border border-white/12 bg-white/[0.07] p-4 pb-6 backdrop-blur-md lg:sticky lg:top-24'>
          {selectedJob ? (
            <>
              <p className='font-[font2] text-xs uppercase tracking-[0.22em] text-[#d3fd50]'>Apply here</p>
              <h3 className='mt-3 font-[font2] text-4xl uppercase leading-none'>{selectedJob.title}</h3>
              <p className='mt-3 font-[font1] text-sm leading-6 text-white/70'>{selectedJob.company} in {selectedJob.location}</p>

              <form onSubmit={handleApply} className='mt-5 grid gap-3'>
                <input
                  required
                  value={application.name}
                  onChange={(event) => updateApplication('name', event.target.value)}
                  className='rounded-2xl border border-white/12 bg-black/24 px-4 py-3 font-[font1] text-white outline-none focus:border-[#d3fd50]'
                  placeholder='Your name'
                />
                <input
                  required
                  type='email'
                  value={application.email}
                  onChange={(event) => updateApplication('email', event.target.value)}
                  className='rounded-2xl border border-white/12 bg-black/24 px-4 py-3 font-[font1] text-white outline-none focus:border-[#d3fd50]'
                  placeholder='Email'
                />
                <input
                  value={application.phone}
                  onChange={(event) => updateApplication('phone', event.target.value)}
                  className='rounded-2xl border border-white/12 bg-black/24 px-4 py-3 font-[font1] text-white outline-none focus:border-[#d3fd50]'
                  placeholder='Phone'
                />
                <textarea
                  required
                  value={application.message}
                  onChange={(event) => updateApplication('message', event.target.value)}
                  className='min-h-28 resize-none rounded-2xl border border-white/12 bg-black/24 px-4 py-3 font-[font1] text-white outline-none focus:border-[#d3fd50]'
                  placeholder='A short note for the employer'
                />
                <button
                  type='submit'
                  className='rounded-2xl bg-white px-5 py-3 font-[font2] text-sm uppercase tracking-[0.16em] text-black transition-colors hover:bg-[#d3fd50]'
                >
                  Save and open listing
                </button>
                <a
                  href={selectedJob.url}
                  target='_blank'
                  rel='noreferrer'
                  className='rounded-2xl border border-white/16 px-5 py-3 text-center font-[font2] text-sm uppercase tracking-[0.16em] text-white/78 transition-colors hover:border-[#d3fd50] hover:text-[#d3fd50]'
                >
                  Open listing
                </a>
              </form>

              {sentApplication && (
                <p className='mt-4 rounded-2xl bg-[#d3fd50] px-4 py-3 font-[font1] text-sm leading-5 text-black'>
                  Thanks {sentApplication.applicant}. Your details are saved. Finish the application on the employer listing.
                </p>
              )}
            </>
          ) : (
            <p className='font-[font1] text-sm leading-6 text-white/70'>No job is selected yet.</p>
          )}
        </aside>
      </section>
    </main>
  )
}

export default Projects
