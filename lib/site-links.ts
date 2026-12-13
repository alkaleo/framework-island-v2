export type SiteLink = {
  label: string
  href: string
}

export const siteLinks: SiteLink[] = [
  { label: "framework island", href: "/" },
  { label: "ventures", href: "/ventures" },
  { label: "groundwork", href: "/groundwork" },
  { label: "company", href: "/company" },
  { label: "blog", href: "/resources#blog" },
]

export function isGroundworkRoute(pathname: string): boolean {
  return pathname === "/groundwork"
}
