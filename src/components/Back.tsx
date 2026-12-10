import Link from "next/link";

// The only navigation on inner pages: a quiet link home.
export function Back({ href = "/", label = "Home", dark = false }: { href?: string; label?: string; dark?: boolean }) {
  return (
    <Link href={href} className={`back ${dark ? "on-dark" : ""}`}>
      ← {label}
    </Link>
  );
}
