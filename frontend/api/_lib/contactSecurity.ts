import { Ratelimit } from "@upstash/ratelimit"; // for deno: see above
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
    redis: Redis.fromEnv(),
    limiter: Ratelimit.slidingWindow(5, "1 h"),
    analytics: true,
    prefix: "contact",
});

function getClientIp(request: Request): string {
    const forwarded = request.headers.get("x-forwarded-for");
    return forwarded?.split(",")[0].trim() || "unknown";
}

// TRUE --> block request
export async function isRateLimited(request: Request): Promise<boolean> {
    try {
        const { success } = await ratelimit.limit(getClientIp(request))
        return !success
    } catch (error) {
        // In case Redis is down
        console.error("Rate limit check failed", error);
        return true;
    }
}