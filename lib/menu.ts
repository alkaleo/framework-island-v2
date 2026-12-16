import { areas, company, groups, home, products, resources } from "./site-map"

type Link = { label: string; href: string; hint?: string }
type Column = { title: string; links: readonly Link[] }
export type MenuItem = Link & {
  columns?: Column[]
  feature?: Link & { image: string }
}

const [solutionsGroup, companyGroup, resourcesGroup] = groups
const [studio, agency, focus, team, about] = company
const [videos, cases, research, checklists, blogs, newsletters] = resources
const [factory, brain] = products

export const menu: MenuItem[] = [
  home,
  {
    ...solutionsGroup,
    columns: [
      { title: "Solutions", links: [
        { ...factory, hint: "Plan, build, and ship software" },
        { ...brain, hint: "Give AI shared context" },
      ] },
      { title: "Get started", links: [
        { ...cases, hint: "See client projects" },
        { ...checklists, hint: "Assess AI readiness" },
      ] },
    ],
    feature: { label: "Explore Groundwork", href: "/groundwork", image: "/images/hero/hero-groundwork.webp" },
  },
  {
    ...companyGroup,
    columns: [
      { title: "Company", links: [studio, agency, team, about] },
      { title: focus.label, links: areas },
    ],
    feature: { label: "Explore focus areas", href: focus.href, image: "/images/hero/hero-city.webp" },
  },
  {
    ...resourcesGroup,
    columns: [
      { title: "Learn", links: [videos, cases, research] },
      { title: "Tools and updates", links: [checklists, blogs, newsletters] },
    ],
    feature: { label: "The Framework Island Experiment", href: "/resources/blog/the-framework-island-experiment", image: "/images/blog/the-framework-island-experiment.webp" },
  },
]
