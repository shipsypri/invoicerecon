// Password gate removed per request. File kept as a no-op so existing imports
// (if any are reintroduced later) don't break the build. Not used anywhere.
export function PasswordGate({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
