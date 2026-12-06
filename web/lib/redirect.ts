export function getSafeRedirect(next: string | null) {
  const isLocalPath = next?.startsWith("/") && !next.startsWith("//")
  const isAuthPage = next?.startsWith("/sign-in") || next?.startsWith("/sign-up")
  return isLocalPath && !isAuthPage ? next! : "/"
}