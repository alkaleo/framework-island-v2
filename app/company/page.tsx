import { GroupPage, groupMetadata } from "@/components/blocks/group-page"

export const metadata = groupMetadata("company")

export default function Page() {
  return <GroupPage category="company" />
}
