const groqKey = import.meta.env.VITE_GROQ_API_KEY;
const groqModel =
  import.meta.env.VITE_GROQ_MODEL || "llama-3.3-70b-versatile";

const makeFallbackPlan = ({
  city,
  days,
  budget,
  interests,
  startDate,
  returnDate,
  travelers,
}) => {
  const safeCity = city || "Tokyo, Kyoto and Osaka";
  const safeDays = Number(days) || 7;
  const safeBudget = budget || "Mid-range";
  const safeInterests =
    interests || "food, culture, city walks and easy transport";

  return {
    source: "demo",
    title: `${safeDays}-day Japan plan for ${safeCity}`,
    overview: `A practical ${safeBudget} itinerary for ${
      travelers || 2
    } traveler(s), departing ${
      startDate || "Flexible"
    } and returning ${
      returnDate || "Flexible"
    }, built around ${safeInterests}.`,
    days: Array.from({ length: Math.min(safeDays, 10) }, (_, index) => ({
      day: index + 1,
      title:
        index === 0
          ? "Arrival and neighborhood reset"
          : `Explore ${safeCity}`,
      plan:
        index === 0
          ? "Arrive, check in, collect your IC transport card, take a short walk nearby and enjoy dinner close to your accommodation."
          : "Visit nearby attractions, enjoy local food and travel efficiently using public transport.",
    })),
    bookingLinks: [
      {
        label: "Flights",
        url: `https://www.google.com/travel/flights?q=flights+to+${encodeURIComponent(
          safeCity
        )}`,
      },
      {
        label: "Hotels",
        url: `https://www.google.com/travel/hotels?q=hotels+in+${encodeURIComponent(
          safeCity
        )}`,
      },
      {
        label: "Things to do",
        url: `https://www.google.com/search?q=${encodeURIComponent(
          `${safeCity} ${safeInterests}`
        )}`,
      },
    ],
  };
};

const stripJsonFence = (text) => {
  return text
    ?.replace(/^```json/i, "")
    ?.replace(/^```/, "")
    ?.replace(/```$/, "")
    ?.trim();
};

const parsePlan = (text, fallbackInput) => {
  try {
    return {
      source: "live",
      ...JSON.parse(stripJsonFence(text)),
    };
  } catch {
    return {
      ...makeFallbackPlan(fallbackInput),
      overview: text || makeFallbackPlan(fallbackInput).overview,
    };
  }
};

export const planTrip = async (input) => {
  if (!groqKey) {
    return makeFallbackPlan(input);
  }

  const prompt = `
Create a realistic Japan travel itinerary.

Return ONLY valid JSON.

Use this schema:

{
  "title":"string",
  "overview":"string",
  "days":[
    {
      "day":1,
      "title":"string",
      "plan":"string"
    }
  ],
  "bookingLinks":[
    {
      "label":"Flights",
      "url":"https://..."
    }
  ]
}

Traveler Request

City/Route: ${input.city}
Days: ${input.days}
Budget: ${input.budget}
Interests: ${input.interests}
Departure Date: ${input.startDate || "Flexible"}
Return Date: ${input.returnDate || "Flexible"}
Travelers: ${input.travelers || 1}
Starting Point: ${input.startPoint || "Not provided"}
Address: ${input.address || "Not provided"}
`;

  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${groqKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: groqModel,
        messages: [
          {
            role: "system",
            content:
              "You are an expert Japan travel planner. Always return ONLY valid JSON matching the requested schema.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0.4,
        max_tokens: 1400,
        response_format: {
          type: "json_object",
        },
      }),
    }
  );

  if (!response.ok) {
    if (response.status === 429) {
      return {
        ...makeFallbackPlan(input),
        warning:
          "Groq rate limit reached. Showing a demo itinerary while your booking stays saved.",
      };
    }

    const error = await response.text();
    throw new Error(`Groq planning failed (${response.status}): ${error}`);
  }

  const data = await response.json();

  const text = data.choices?.[0]?.message?.content;

  return parsePlan(text, input);
};