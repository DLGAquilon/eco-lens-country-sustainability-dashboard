import "server-only";

const BASE_URL = "https://api.restcountries.com/countries/v5";
const COUNTRY_FIELDS = [
  "names.common",
  "codes.alpha_2",
  "flag.url_svg",
  "capitals",
  "region",
  "coordinates.lat",
  "coordinates.lng",
  "population",
  "area.kilometers",
].join(",");

export async function fetchEcoCountries() {
  const apiKey = process.env.RESTCOUNTRIES_API_KEY;
  if (!apiKey) {
    throw new Error("Missing RESTCOUNTRIES_API_KEY environment variable.");
  }

  const countries = [];
  let offset = 0;
  let hasMore = true;

  while (hasMore) {
    const url = new URL(BASE_URL);
    url.searchParams.set("limit", "100");
    url.searchParams.set("offset", String(offset));
    url.searchParams.set("response_fields", COUNTRY_FIELDS);

    const response = await fetch(url, {
      headers: { Authorization: `Bearer ${apiKey}` },
      next: { revalidate: 3600 },
    });
    const data = await response.json();

    if (!response.ok) {
      const message = data.errors?.map((error) => error.message).join("; ");
      throw new Error(
        `Could not fetch countries (HTTP ${response.status})${message ? `: ${message}` : ""}`,
      );
    }

    const page = data.data?.objects;
    if (!Array.isArray(page)) {
      throw new Error("Country API returned an invalid response.");
    }

    countries.push(
      ...page.map((country) => ({
        name: country.names.common,
        cca2: country.codes?.alpha_2,
        flag: country.flag?.url_svg,
        capital:
          country.capitals?.find((capital) => capital.attributes?.primary)
            ?.name ||
          country.capitals?.[0]?.name ||
          "N/A",
        region: country.region || "Other",
        coords: {
          lat: country.coordinates?.lat,
          lng: country.coordinates?.lng,
        },
        population: country.population || 0,
        area: country.area?.kilometers || 0,
      })),
    );

    hasMore = data.data.meta?.more === true;
    offset += page.length;
    if (hasMore && page.length === 0) {
      throw new Error("Country API pagination returned an empty page.");
    }
  }

  return countries.sort((a, b) => a.name.localeCompare(b.name));
}
