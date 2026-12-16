export type Example = { stage: string; summary: string; fields: [string, string][] }
export type Product = "factory" | "brain"

export const examples: Record<Product, Example[]> = {
  brain: [
    {
      stage: "Meeting notes",
      summary: "“Could we get a weekly report of open orders every Monday?”",
      fields: [["Source", "Project call · 12:48"], ["Status", "Awaiting review"]],
    },
    {
      stage: "Context confirmed",
      summary: "The team links the request to the customer portal project.",
      fields: [["Project", "Customer portal"], ["Confirmed by", "Account lead"]],
    },
    {
      stage: "Decision history",
      summary: "The client confirmed Friday delivery instead of Monday.",
      fields: [["Previous schedule", "Monday · Project call"], ["Current schedule", "Friday · Follow-up email"]],
    },
    {
      stage: "Answer with sources",
      summary: "“When should we send the report?”",
      fields: [["Answer", "Every Friday"], ["Source", "Follow-up email · 10:15"]],
    },
  ],
  factory: [
    {
      stage: "Requirement",
      summary: "Send each account a report of its open orders every Friday.",
      fields: [["Project", "Customer portal"], ["Source", "Company Brain · Client request"]],
    },
    {
      stage: "Technical plan",
      summary: "Schedule a weekly export and check that each report contains only that account’s orders.",
      fields: [["Reviewer", "Engineering lead"], ["Decision", "Approved for development"]],
    },
    {
      stage: "Work in progress",
      summary: "Build and test the weekly report.",
      fields: [["Engineer", "Set up the Friday schedule"], ["Coding agent", "Write account isolation tests"]],
    },
    {
      stage: "Release review",
      summary: "Two sample accounts received separate reports. The engineer approved the release.",
      fields: [["Tests", "Passed"], ["Release", "Approved by engineering lead"]],
    },
    {
      stage: "New request",
      summary: "“Can we also see how long each order has been open?”",
      fields: [["Source", "Customer feedback"], ["Next requirement", "Add order age to the report"]],
    },
  ],
}
