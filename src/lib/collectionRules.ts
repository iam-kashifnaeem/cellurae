export type ServiceStatus = "Draft" | "Coming Soon" | "Request Only" | "Active" | "Paused";
export const serviceStatuses: ServiceStatus[] = ["Draft", "Coming Soon", "Request Only", "Active", "Paused"];
export const isPublicService = (status: ServiceStatus) => status !== "Draft";
export const acceptsRequests = (status: ServiceStatus) => status === "Active" || status === "Request Only";
export const isBookable = (status: ServiceStatus) => status === "Active";
export function readinessError(service: { status: ServiceStatus; readiness_verified: boolean; approval_notes: string; service_location: string; availability: string }) {
  if (acceptsRequests(service.status) && (!service.readiness_verified || service.approval_notes.trim().length < 10)) return "Verify readiness and document approval first.";
  if (isBookable(service.status) && (!service.service_location.trim() || !service.availability.trim())) return "Active services require confirmed location and availability.";
  return null;
}
export const pipelines = {
  individual: ["New Inquiry", "Appointment Requested", "Appointment Confirmed", "Service Completed", "Follow-Up", "Closed"],
  employer: ["New Lead", "Qualified Lead", "Discovery Scheduled", "Quote Sent", "Contract Review", "Account Approved", "Active Account", "Renewal"],
  partner: ["New Partnership Lead", "Qualification", "Credential Review", "Agreement Pending", "Active Partner", "Inactive"],
  government: ["New Procurement Inquiry", "Qualification Review", "Solicitation Documents Received", "Bid / No-Bid Decision", "Proposal in Preparation", "Proposal Submitted", "Clarifications / Negotiation", "Awarded", "Not Awarded", "Contract Active", "Renewal Opportunity"],
};
export type InquiryKind = keyof typeof pipelines;