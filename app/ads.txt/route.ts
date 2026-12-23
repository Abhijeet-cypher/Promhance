import { ADSENSE_CLIENT } from "@/lib/ads";

export const dynamic = "force-static";

/** Google's certification authority id, the same for every AdSense publisher. */
const GOOGLE_TAG_ID = "f08c47fec0942fa0";

export function GET() {
  const body = ADSENSE_CLIENT
    ? `google.com, ${ADSENSE_CLIENT.replace(/^ca-/, "")}, DIRECT, ${GOOGLE_TAG_ID}\n`
    : "# No advertising sellers are configured for this site.\n";

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
