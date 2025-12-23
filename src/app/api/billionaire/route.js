import { NextResponse } from "next/server";

export async function GET() {
  const url =
    "https://www.forbes.com/forbesapi/person/rtb/0/position/true.json";

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        Referer: "https://www.forbes.com/real-time-billionaires/",
        Origin: "https://www.forbes.com",
        Accept: "application/json, text/plain, */*",
      },
      next: { revalidate: 60 }, // Cache data for 60 seconds so it doesn't crash on too many refreshes
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: "Forbes blocked the request" },
        { status: 500 }
      );
    }

    const data = await response.json();

    // Get the #1 person
    const topPerson = data.personList.personsLists[0];

    return NextResponse.json({
      name: topPerson.personName,
      // 'finalWorth' is the real-time value. Fallback to 'estWorthPrev' if it's missing.
      worth: topPerson.finalWorth || topPerson.estWorthPrev,
      source: topPerson.source,
      country: topPerson.country,
      // Construct the image URL dynamically
      image: topPerson.imageUri
        ? `https://specials-images.forbesimg.com/imageserve/${topPerson.imageUri}/200x200.jpg`
        : null,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
