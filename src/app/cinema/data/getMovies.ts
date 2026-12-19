import { cacheLife } from "next/cache";
import { isMovie, type Movie } from "./catalog";
import snapshot from "./now-showing.json";

export async function getMovies(): Promise<Movie[]> {
  "use cache";
  cacheLife("minutes");
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (url && key) {
    try {
      const endpoint = new URL("/rest/v1/vyra_movies", url);
      endpoint.searchParams.set(
        "select",
        "id,title,genre,director,rating,duration_minutes,release_date,poster_url,trailer_url,source_url,captured_on",
      );
      endpoint.searchParams.set("order", "slot.asc");
      endpoint.searchParams.set("limit", "10");
      const response = await fetch(endpoint, {
        headers: { apikey: key },
        signal: AbortSignal.timeout(4000),
        redirect: "error",
      });
      if (response.ok) {
        const rows: unknown = await response.json();
        if (Array.isArray(rows) && rows.length && rows.every(isMovie))
          return rows;
      }
    } catch {
      // Keep the map usable when the remote catalogue is unavailable.
    }
    console.warn(
      "VYRA: Supabase catalogue unavailable or invalid. Using local movie snapshot.",
    );
  }
  return snapshot;
}
