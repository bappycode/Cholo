import { type Request, type Response, type NextFunction } from 'express';
import { getSessionUser } from './getSession.ts';

// Lets a request through only when the signed-in user's role is allowed.
// The user's id is saved on res.locals under `localsKey` for the controller,
// and the whole signed-in user under `res.locals.user`.
const requireRole =
  (isAllowed: (role?: string) => boolean, localsKey: string, deniedMessage: string) =>
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await getSessionUser(req.headers.cookie);

    if (!user) {
      res.status(401).send({ error: 'Sign in first.' });
      return;
    }
    if (!isAllowed(user.role)) {
      res.status(403).send({ error: deniedMessage });
      return;
    }

    res.locals[localsKey] = user.id;
    res.locals.user = user;
    next();
  };

export default requireRole;
