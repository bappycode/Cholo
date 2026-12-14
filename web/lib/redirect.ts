// The page to open after signing in. `next` comes from the address bar, so anyone can write it:
// only a path on this website is allowed, never another website.
export function getSafeRedirect(next: string | null) {
  if (!next?.startsWith("/")) return "/"

  // Read it the way the browser would, against a made-up website. "/\evil.com" looks local
  // but the browser reads it as another website, so it no longer has the made-up one's origin.
  const base = "http://local.invalid"
  if (!URL.canParse(next, base)) return "/"
  const url = new URL(next, base)
  const path = url.pathname + url.search + url.hash
  if (url.origin !== base || path.startsWith("//")) return "/"

  const isAuthPage = path.startsWith("/sign-in") || path.startsWith("/sign-up")
  return isAuthPage ? "/" : path
}
