const jsearchHost = import.meta.env.VITE_JSEARCH_HOST || "jsearch.p.rapidapi.com"
const jsearchKey = import.meta.env.VITE_RAPIDAPI_KEY
const jsearchPath = import.meta.env.VITE_JSEARCH_PATH || "/search-v2"

const getApplyLink = (job) => {
  const applyOption = Array.isArray(job.job_apply_options)
    ? job.job_apply_options.find((option) => option.apply_link)
    : null

  return job.job_apply_link || applyOption?.apply_link || job.job_google_link || "#"
}

const normalizeSalary = (job) => {
  if (job.job_salary) return job.job_salary
  if (job.job_min_salary || job.job_max_salary) {
    return [job.job_min_salary, job.job_max_salary].filter(Boolean).join(" - ")
  }

  return "Salary not listed"
}

const normalizeJob = (job, index) => ({
  id: job.job_id || `${job.employer_name || "job"}-${index}`,
  title: job.job_title || "Open role",
  company: job.employer_name || job.job_publisher || "Employer not listed",
  location: [job.job_city, job.job_state, job.job_country].filter(Boolean).join(", ") || job.job_location || "Location flexible",
  type: job.job_employment_type || job.job_employment_types?.[0] || "Check listing",
  salary: normalizeSalary(job),
  url: getApplyLink(job),
  description: job.job_description || "Open the listing for responsibilities, visa requirements and application steps.",
})

const getJobsFromResponse = (data) => {
  if (Array.isArray(data.data?.jobs)) return data.data.jobs
  if (Array.isArray(data.data?.[0]?.jobs)) return data.data[0].jobs
  if (Array.isArray(data.data)) return data.data
  if (Array.isArray(data.jobs)) return data.jobs

  return []
}

export const searchJobs = async ({ query, location, page = 1 }) => {
  if (!jsearchKey) {
    throw new Error("Add VITE_RAPIDAPI_KEY in your .env file to search real jobs.")
  }

  const normalizedLocation = (location || "Japan").toLowerCase()
  const country = normalizedLocation.includes("japan") ? "jp" : ""
  const searchParams = new URLSearchParams({
    query: query || "part time jobs",
    page: String(page),
    num_pages: "1",
  })

  if (country) {
    searchParams.set("country", country)
  }

  const response = await fetch(`https://${jsearchHost}${jsearchPath}?${searchParams}`, {
    method: "GET",
    headers: {
      "X-RapidAPI-Key": jsearchKey,
      "X-RapidAPI-Host": jsearchHost,
    },
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    const apiMessage = errorData?.message ? ` ${errorData.message}` : ""

    throw new Error(`Job search failed with status ${response.status}.${apiMessage}`)
  }

  const data = await response.json()
  const rawJobs = getJobsFromResponse(data)
  const jobs = rawJobs.map(normalizeJob)

  return {
    source: "live",
    jobs,
    message: jobs.length
      ? `Live Japan jobs loaded${location ? ` for ${location}` : ""}.`
      : "No live jobs matched this search. Try a broader role like developer, cafe, hotel or part time.",
  }
}
