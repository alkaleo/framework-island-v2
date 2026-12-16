import { GroupPage, groupMetadata } from "@/components/blocks/group-page"

export const metadata = groupMetadata("resources")

export default function Page() {
  return <GroupPage category="resources" />
}
