import { type Request, type Response, type NextFunction } from 'express';

// Allows each caller `limit` requests per minute, and answers 429 after that.
// A caller is the signed-in user; on routes without sign-in it is the IP address.
//
// The counts live in this server's memory: they reset on restart and are not shared between
// several servers. If the API is deployed behind a proxy (such as Vercel), set Express
// "trust proxy", otherwise every visitor looks like the same IP address.
const rateLimit = (limit: number) => {
  const recentRequests = new Map<string, number[]>(); // caller -> times of the last minute's requests

  return (req: Request, res: Response, next: NextFunction) => {
    const caller = res.locals.user?.id ?? req.ip;
    const now = Date.now();
    const times = (recentRequests.get(caller) ?? []).filter((time) => now - time < 60_000);

    if (times.length >= limit) {
      res.status(429).send({ error: 'Too many requests. Please wait a minute and try again.' });
      return;
    }

    recentRequests.set(caller, [...times, now]);
    next();
  };
};

export default rateLimit;
