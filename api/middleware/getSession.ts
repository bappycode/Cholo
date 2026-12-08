import 'dotenv/config';

const WEB_URL = process.env.WEB_URL ?? 'http://localhost:3000';

export interface SessionUser {
  id: string;
  role?: string;
  name?: string;
  email?: string;
}

// Sign-in lives in the web app (Better Auth), so ask it who this cookie belongs to.
export const getSessionUser = async (cookie: string | undefined): Promise<SessionUser | null> => {
  const response = await fetch(`${WEB_URL}/api/auth/get-session`, {
    headers: { cookie: cookie ?? '' },
  });
  const session = response.ok ? await response.json() : null;

  return session?.user ?? null;
};
