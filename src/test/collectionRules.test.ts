import { describe, it, expect } from "vitest";
import { isPublicService, acceptsRequests, isBookable, readinessError, pipelines } from "@/lib/collectionRules";
describe("service activation rules", () => {
  it("Draft is not public", () => expect(isPublicService("Draft")).toBe(false));
  it("Coming Soon is public information only", () => { expect(isPublicService("Coming Soon")).toBe(true); expect(acceptsRequests("Coming Soon")).toBe(false); expect(isBookable("Coming Soon")).toBe(false); });
  it("Request Only accepts inquiries without instant booking", () => { expect(acceptsRequests("Request Only")).toBe(true); expect(isBookable("Request Only")).toBe(false); });
  it("Active is bookable", () => expect(isBookable("Active")).toBe(true));
  it("Paused excludes appointment requests", () => { expect(acceptsRequests("Paused")).toBe(false); expect(isBookable("Paused")).toBe(false); });
  it("unverified services cannot become Active", () => expect(readinessError({status:"Active",readiness_verified:false,approval_notes:"Not verified yet",service_location:"",availability:""})).not.toBeNull());
  it("Active requires confirmed location and availability", () => expect(readinessError({status:"Active",readiness_verified:true,approval_notes:"Owner verified readiness",service_location:"",availability:""})).not.toBeNull());
  it("verified Request Only does not require invented appointment slots", () => expect(readinessError({status:"Request Only",readiness_verified:true,approval_notes:"Owner verified readiness",service_location:"",availability:""})).toBeNull());
  it("procurement has exactly the eleven required stages", () => expect(pipelines.government).toEqual(["New Procurement Inquiry","Qualification Review","Solicitation Documents Received","Bid / No-Bid Decision","Proposal in Preparation","Proposal Submitted","Clarifications / Negotiation","Awarded","Not Awarded","Contract Active","Renewal Opportunity"]));
});