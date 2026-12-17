import { cacheLife } from "next/cache";

// Cached and revalidated daily, so the static page picks up a new year without a redeploy.
export async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
