const requestStore: Record<string, number[]> = {};

const TIME_WINDOW = 10 * 1000;
const MAX_REQUESTS = 5;

export default function slidingWindow(userId: string):boolean {
    const currentTime = Date.now();
    const cutoff = currentTime - TIME_WINDOW;

    console.log("\n--------------------------------");
    console.log(`Request received for user: ${userId}`);
    console.log(`Current time: ${currentTime}`);

    requestStore[userId] ??= [];

    console.log(
        `Requests before cleanup: ${requestStore[userId].length}`
    );

    requestStore[userId] = requestStore[userId].filter(
        timestamp => timestamp > cutoff
    );

    console.log(
        `Requests after cleanup: ${requestStore[userId].length}`
    );

    console.log(
        `Valid timestamps:`,
        requestStore[userId]
    );

    if (requestStore[userId].length >= MAX_REQUESTS) {
        console.log(
            `BLOCKED: User has already made ${requestStore[userId].length} requests in the last ${TIME_WINDOW / 1000} seconds`
        );

        return false;
    }

    requestStore[userId].push(currentTime);

    console.log(
        `ALLOWED: Request recorded`
    );

    console.log(
        `Current request count in window: ${requestStore[userId].length}/${MAX_REQUESTS}`
    );

    console.log("--------------------------------\n");

    return true;
}