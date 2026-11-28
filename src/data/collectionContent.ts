import collectionImage from "@/assets/lab-specimen-collection.jpg";
import phlebotomyImage from "@/assets/lab-phlebotomy.jpg";
import coachingImage from "@/assets/wellness-coaching-session.jpg";
import nutritionImage from "@/assets/nutrition-wholefoods.jpg";
import dnaImage from "@/assets/dna-testing-real.jpg";
import fingerprintImage from "@/assets/fingerprinting-service.jpg";
import breathImage from "@/assets/breath-alcohol-testing.jpg";
import mobileImage from "@/assets/mobile-collection-service.jpg";
import backgroundImage from "@/assets/background-screening-service.jpg";
import type { InquiryKind } from "@/lib/collectionRules";

export interface CollectionContent {
  slug: string;
  name: string;
  headline: string;
  /** Short service explanation, roughly 50–90 words. */
  intro: string;
  image: string;
  alt: string;
  /** Who the service is for. */
  whoFor: string;
  /** How the appointment works, as short steps. */
  howItWorks: string[];
  offerings: string[];
  /** Brief accuracy note about the boundaries of the service. */
  boundary: string;
  faq: [string, string][];
}

const standardSteps = [
  "Book online or send a request — choose the service, location and time that suit you",
  "We confirm your appointment and send your preparation instructions",
  "Arrive with your identification and documents — your collector handles the rest",
];

export const collectionContent: CollectionContent[] = [
  {
    slug: "drug-testing",
    name: "Drug Testing",
    headline: "Professional Drug Testing Collection Services.",
    intro: "Professional specimen collection for individuals and employers — DOT and non-DOT urine collections, hair specimen collection, pre-employment testing, random programs and post-accident coordination. Every collection follows documented procedures, with analysis performed by independent authorized laboratories.",
    image: collectionImage,
    alt: "Organized specimen containers and supplies in a professional collection setting",
    whoFor: "Individuals with a testing order, and employers running pre-employment, random, post-accident or return-to-duty programs.",
    howItWorks: standardSteps,
    offerings: ["DOT and non-DOT urine collections", "Hair specimen collection", "Pre-employment and random program collections", "Post-accident and reasonable-suspicion collections", "Return-to-duty and follow-up collections"],
    boundary: "Collection is distinct from laboratory analysis and medical review — independent authorized laboratories and Medical Review Officers perform those functions where required.",
    faq: [
      ["Do you perform the laboratory analysis?", "Our role is professional collection and coordination. Independent authorized laboratory partners perform analysis, with Medical Review Officer review where required."],
      ["How do I arrange a collection?", "Book online or send a request with the service you need — our team confirms the details and scheduling directly with you."],
      ["How long do results take?", "Timing depends on the test type and the independent laboratory pathway. Your employer or ordering party receives results through their authorized channel."],
    ],
  },
  {
    slug: "dot-drug-testing",
    name: "DOT Drug Testing",
    headline: "DOT Drug Testing for Safety-Sensitive Workforces.",
    intro: "Compliant specimen collection for trucking companies, fleet operators, transit organizations and other DOT-regulated employers. Collections follow current 49 CFR Part 40 requirements, including identity verification and the federal custody-and-control process, with analysis through certified laboratories and Medical Review Officers.",
    image: collectionImage,
    alt: "Prepared specimen collection materials in a documented collection workflow",
    whoFor: "DOT-regulated employers and their safety-sensitive employees — trucking, transit, pipeline, rail, aviation and maritime workforces.",
    howItWorks: [
      "Your employer provides the testing authorization and collection reason",
      "Book your collection appointment online or through your employer",
      "Bring qualifying photo ID — your collector completes the federal custody-and-control process with you",
    ],
    offerings: ["Pre-employment and random collections", "Post-accident and reasonable-suspicion collections", "Return-to-duty and follow-up collections", "Employer authorization and collection coordination"],
    boundary: "DOT collections follow regulated federal procedures and are not interchangeable with non-DOT testing. Certified laboratory analysis and MRO review are performed by appropriately qualified independent parties.",
    faq: [
      ["What is the difference between DOT and non-DOT?", "DOT programs have specific federal requirements for safety-sensitive workforces under 49 CFR Part 40. A non-DOT test is not a substitute for a required DOT test."],
      ["What do I bring to a DOT collection?", "Qualifying government-issued photo identification, your employer's testing authorization if supplied, and any written instructions from your employer."],
      ["What should an employer include in an inquiry?", "Company name, DOT agency, workforce size, anticipated volume, location and the collection needs being considered."],
    ],
  },
  {
    slug: "non-dot-drug-testing",
    name: "Non-DOT Drug Testing",
    headline: "Non-DOT Drug Testing for Your Workforce.",
    intro: "Employer-directed specimen collection for organizations outside DOT-regulated testing — pre-employment screening, policy-based random programs and post-incident coordination. Collections are matched to your written policies and handled through authorized laboratory and Medical Review Officer pathways.",
    image: collectionImage,
    alt: "Specimen collection supplies organized for a professional appointment",
    whoFor: "Employers with workplace testing policies, and individuals with a non-DOT testing order from an employer or organization.",
    howItWorks: standardSteps,
    offerings: ["Pre-employment collections", "Employer policy-based random collections", "Post-incident collection coordination", "Laboratory and MRO pathways where applicable"],
    boundary: "Employer policies, consent requirements and applicable law determine the appropriate collection pathway. Non-DOT collections do not satisfy DOT-regulated requirements.",
    faq: [
      ["Who determines the screening requirements?", "The requesting employer and authorized screening partners determine the program, authorization and testing requirements."],
      ["Are results immediate?", "Timing depends on the test type and the independent laboratory pathway — no instant-result promise is made."],
      ["Can individuals book without an employer?", "Yes, where a testing order or authorization exists. Bring your photo ID and any order information to your appointment."],
    ],
  },
  {
    slug: "dna-testing",
    name: "DNA Testing",
    headline: "DNA Sample Collection Through Qualified Laboratory Partners.",
    intro: "Convenient, professional DNA sample collection — paternity, relationship, legal chain-of-custody, immigration and informational collections. Samples are collected with careful identity verification and documentation, then tested by independent qualified laboratory partners.",
    image: dnaImage,
    alt: "Professional preparing a DNA sample collection kit",
    whoFor: "Families establishing relationships, attorneys and courts needing legal chain-of-custody collections, immigration cases, and individuals seeking informational testing.",
    howItWorks: [
      "Tell us the purpose of your test so the correct collection process is used",
      "Book your appointment and bring identification for each participant",
      "Your collector verifies identity, collects the samples and documents the chain of custody where required",
    ],
    offerings: ["Paternity and maternity sample collections", "Family relationship testing collections", "Legal chain-of-custody collections", "Immigration-related collections subject to agency requirements", "Informational DNA collections"],
    boundary: "Independent qualified laboratory partners perform the testing. Legal and immigration collections require the correct chain of custody and receiving-agency instructions; informational tests may not be accepted for legal purposes.",
    faq: [
      ["Is informational testing the same as legal testing?", "No. Legal testing requires verified identity and a documented chain-of-custody process. Informational results may not meet those requirements."],
      ["Can an immigration collection be arranged?", "Yes. Immigration cases follow U.S. Department of State and AABB-accredited laboratory procedures — contact our team with your case documents so the correct process is followed."],
      ["What do participants bring?", "Government-issued photo ID for each adult, guardian documentation for minors where required, and any laboratory case information issued to you."],
    ],
  },
  {
    slug: "fingerprinting",
    name: "Fingerprinting",
    headline: "Fingerprinting for Employment, Licensing and Personal Requirements.",
    intro: "Professional ink fingerprint cards and Live Scan collection where approved — for employment, licensing, certification and personal records. Prints are taken by trained collectors with careful attention to quality so your submission is accepted the first time.",
    image: fingerprintImage,
    alt: "Technician guiding a client's fingerprints onto an ink fingerprint card",
    whoFor: "Job applicants, licensing and certification candidates, volunteers and anyone asked to submit fingerprints to a requesting agency.",
    howItWorks: [
      "Confirm whether your requesting organization needs ink cards or Live Scan",
      "Book your appointment and bring your photo ID and agency instructions",
      "Your collector rolls your prints and completes the required cards or submission",
    ],
    offerings: ["Ink fingerprint collection", "Fingerprint card preparation", "Employment and licensing-related collection", "Live Scan through approved arrangements"],
    boundary: "Fingerprint collection is not itself a criminal history background check — authorized receiving organizations handle submissions and results.",
    faq: [
      ["Do you issue background check results?", "No. Fingerprint collection does not itself produce a criminal history report — the authorized receiving organization handles submission and results."],
      ["Is Live Scan available?", "Live Scan is offered through approved arrangements. Ask our team to confirm availability for your specific requirement."],
      ["What is an ORI number?", "An ORI number identifies the agency requesting your fingerprints. When required, your requesting agency provides it — bring it to your appointment."],
    ],
  },
  {
    slug: "breath-alcohol-testing",
    name: "Breath Alcohol Testing",
    headline: "Workplace Alcohol Screening and Testing Services.",
    intro: "Professional breath alcohol testing for DOT and non-DOT workplace programs, performed with approved equipment and documented procedures. Employer-directed screening is coordinated around your program requirements and scheduling needs.",
    image: breathImage,
    alt: "Professional breath alcohol testing device in a modern screening room",
    whoFor: "DOT-regulated and non-DOT employers with alcohol testing programs, and employees directed to complete a breath alcohol test.",
    howItWorks: [
      "Your employer confirms the testing authorization and program requirements",
      "Book your appointment or attend your scheduled workplace screening",
      "Bring qualifying photo ID — the test takes only a few minutes",
    ],
    offerings: ["DOT breath alcohol testing", "Non-DOT workplace alcohol screening", "Employer-directed coordination"],
    boundary: "DOT alcohol testing requires qualified personnel, approved equipment, calibration and verified procedures — services are offered only where all applicable requirements are met.",
    faq: [
      ["How do I arrange DOT alcohol testing?", "Send a request and our team will confirm qualified personnel, equipment and scheduling for your requirement."],
      ["Who authorizes an employer-directed test?", "The requesting employer confirms the program, collection reason and required authorization before any appointment."],
      ["How long does the test take?", "The test itself takes only a few minutes once identity verification and paperwork are complete."],
    ],
  },
  {
    slug: "mobile-collection",
    name: "Mobile Collection Services",
    headline: "Professional Collection Services at Your Location.",
    intro: "On-site specimen collection for workplaces, organizations and groups — single visits, multi-employee collection days and recurring arrangements. Our collectors bring documented procedures and professional equipment to your site.",
    image: mobileImage,
    alt: "Organized mobile specimen collection kit prepared for a workplace visit",
    whoFor: "Employers, agencies and organizations that need collections brought to their workplace, jobsite or event.",
    howItWorks: [
      "Tell us your location, headcount and the services you need",
      "We confirm coverage, site requirements and a schedule with you",
      "Our collector arrives with everything needed and completes each collection on site",
    ],
    offerings: ["Single-location collection visits", "Multiple-employee collection planning", "Scheduled employer collection days", "Recurring collection arrangements", "Laboratory network coordination"],
    boundary: "Mobile availability and geographic coverage are confirmed for each request, and collection types depend on personnel qualifications and partner arrangements.",
    faq: [
      ["Which areas do you cover?", "Coverage is confirmed per request — tell us your location and we will confirm whether a mobile visit can be arranged."],
      ["Can you collect from multiple employees?", "Yes. Group visits can be arranged subject to collection types, staffing, site suitability and availability."],
      ["What does our site need to provide?", "A suitable private collection space, plus access and parking details shared with our team in advance."],
    ],
  },
  {
    slug: "lab-collection",
    name: "Phlebotomy & Laboratory Collections",
    headline: "Convenient Specimen Collection and Laboratory Coordination.",
    intro: "Professional phlebotomy and specimen collection for physician-ordered and laboratory-authorized testing. We collect, handle and transport specimens with careful documentation while independent authorized laboratories perform the analysis.",
    image: phlebotomyImage,
    alt: "Professional phlebotomy collection conducted by a healthcare professional",
    whoFor: "Patients with a physician order or laboratory requisition, laboratories needing a local collection partner, and providers arranging specimen collection.",
    howItWorks: [
      "Confirm your laboratory requisition or authorized order",
      "Book your appointment and bring your ID, requisition and any kit supplied to you",
      "Your collector draws and documents your specimen and coordinates transport to the laboratory",
    ],
    offerings: ["Blood specimen collection", "Physician-ordered specimen collection", "Mobile phlebotomy where approved", "Specimen handling and transport coordination", "Collection support for laboratory partners"],
    boundary: "We collect and coordinate specimens while an independent authorized laboratory performs testing — testing is not performed on site, and results come from the laboratory and your provider.",
    faq: [
      ["Is a physician order required?", "Requirements depend on the specimen and receiving laboratory — confirm the correct order and kit before booking."],
      ["Do I need to fast?", "Only when your ordered tests require it. Your requisition or ordering provider will specify any fasting instructions."],
      ["Will you interpret my results?", "Collection and logistics are distinct from diagnosis and interpretation. Results and medical questions belong with the authorized laboratory and your healthcare provider."],
    ],
  },
  {
    slug: "background-screening",
    name: "Background Screening",
    headline: "Workforce Onboarding and Screening Support.",
    intro: "Employer background screening coordination and I-9 verification support through authorized vendor pathways. We help organizations run compliant, well-documented screening with proper disclosure and authorization workflows.",
    image: backgroundImage,
    alt: "Organized professional desk with screening documentation and a laptop",
    whoFor: "Employers onboarding new hires, organizations with screening requirements, and employees asked to complete screening or I-9 verification.",
    howItWorks: [
      "The employer or screening vendor provides the required disclosures and authorization forms",
      "You review and authorize the screening before anything begins",
      "Screening is completed through authorized vendor channels with documented results",
    ],
    offerings: ["Employer screening coordination", "Authorized screening vendor referrals", "I-9 document verification support where authorized", "Fingerprinting appointment coordination", "Workforce onboarding support"],
    boundary: "Screening requires applicable consent, privacy protections and authorized vendor arrangements. Employers retain their legal hiring and verification responsibilities.",
    faq: [
      ["Which documents work for I-9 verification?", "One document from USCIS List A, or one from List B plus one from List C. You choose which acceptable documents to present — see the official USCIS Lists of Acceptable Documents."],
      ["Does this include E-Verify?", "E-Verify participation is only offered where verified enrollment and authorization exist. Ask our team about current arrangements."],
      ["Who is responsible for consent and hiring decisions?", "The employer and authorized screening providers fulfill applicable consent, notice and decision-making obligations."],
    ],
  },
  {
    slug: "specialty-collection",
    name: "Specialty Collection Services",
    headline: "Specialty Specimen Collection for Unique Requirements.",
    intro: "Specialized collection services matched to unique requirements — hair specimen collection, gender-reveal collections, paramedical examination partnerships, court-ordered collections and health and wellness DNA. Each service follows the actual requirements of its receiving organization or partner.",
    image: collectionImage,
    alt: "Professional specialty collection supplies prepared for an appointment",
    whoFor: "Individuals and organizations with specialized collection needs — legal authorities, insurance and examination providers, expectant families and wellness programs.",
    howItWorks: [
      "Tell us the service and the requesting organization's requirements",
      "We confirm the correct procedure, documentation and scheduling with you",
      "Your collector follows the partner's exact collection protocol at your appointment",
    ],
    offerings: ["Hair specimen collection", "Gender-reveal specimen collection", "Paramedical examination partnerships", "Court-ordered and probation-related collections", "Health and wellness DNA collections"],
    boundary: "Specialty collections depend on the receiving organization's requirements, chain-of-custody rules and applicable authorizations — each category is confirmed individually before scheduling.",
    faq: [
      ["Can you handle a court-ordered collection?", "Yes, where the receiving authority's requirements and our availability align. Send a request with the issuing authority's instructions."],
      ["What is a paramedical examination partnership?", "Paramedical collections support insurance and examination providers through authorized partner arrangements, following the partner's preparation instructions."],
      ["How do gender-reveal collections work?", "We collect the specimen following the partner laboratory's timing and preparation instructions, and the laboratory processes your result."],
    ],
  },
  {
    slug: "weight-management-dna-testing",
    name: "Weight Management DNA Testing",
    headline: "Discover More About Your Genetic Wellness Profile.",
    intro: "Weight Management DNA Testing pairs professional specimen collection with genetic wellness testing through qualified laboratory partners. Testing may provide additional insights into traits associated with nutrition, metabolism and weight management — educational information that complements lifestyle-based weight management support.",
    image: dnaImage,
    alt: "Professional preparing a wellness DNA sample collection kit",
    whoFor: "Adults exploring a personalized approach to wellness who want educational genetic insights to discuss with their qualified healthcare provider, alongside nutrition and lifestyle support.",
    howItWorks: [
      "Send a request — we confirm the correct laboratory partner process for your test before any appointment",
      "Your collector verifies your identity, reviews consent and collects your specimen following the partner laboratory's protocol",
      "The laboratory partner performs the testing and delivers your report through its authorized process",
    ],
    offerings: ["DNA specimen collection", "Laboratory partner testing", "Genetic wellness reports, where offered by the partner", "Educational information about selected nutrition- and weight-related genetic traits"],
    boundary: "Genetic wellness testing is informational and does not diagnose medical conditions or guarantee weight-loss results. Specific genes, test panels, pricing and turnaround times come from the laboratory partner's approved test catalog.",
    faq: [
      ["What does the test explore?", "Selected genetic traits associated with nutrition, metabolism and weight management, as defined by the laboratory partner's approved test catalog."],
      ["Is this a medical diagnosis?", "No. Genetic wellness testing is informational and educational. It does not diagnose medical conditions, and results should be discussed with a qualified healthcare provider."],
      ["How are results delivered?", "The laboratory partner delivers results through its own authorized reporting process. CELLURAE HEALTH performs the collection, not the analysis."],
      ["What specimen is used?", "The collection method follows the specific test ordered through the laboratory partner — not every wellness DNA test uses the same specimen."],
    ],
  },
];

export interface AudienceContent { path: string; eyebrow: string; title: string; intro: string; kind: InquiryKind; cta: string; points: [string,string][]; }
export const audienceContent: AudienceContent[] = [
  { path: "/employers", eyebrow: "For employers", title: "Workforce Screening Made Simple.", intro: "Streamline employee screening and specimen collection with convenient, coordinated services tailored to your organization.", kind: "employer", cta: "Open a Business Account", points: [["A program shaped around your workforce", "Healthcare, homecare, staffing, transportation, logistics, construction, manufacturing, hospitality, security and public-sector contractors each have distinct needs."], ["Individual and group collections", "Coordinate collection volume, site requirements and employee authorization in one straightforward process."], ["Mobile and recurring arrangements", "Arrange onsite days or recurring programs tailored to your coverage, personnel and scheduling needs."], ["One coordinated onboarding process", "Review laboratory/TPA requirements, business account expectations and a tailored proposal with our team."]] },
  { path: "/industries/transportation", eyebrow: "Transportation & DOT employers", title: "A Coordinated Collection Pathway for Safety-Sensitive Workforces.", intro: "Share your fleet locations, applicable DOT agencies and anticipated volume so a qualified collection program can be arranged around your operations.", kind: "employer", cta: "Request DOT Employer Pricing", points: [["Agency-specific program planning", "Identify the governing DOT agency, safety-sensitive positions and employer program requirements."], ["Collection reasons and authorization", "Arrange pre-employment, random, post-accident and other required collections for your program."], ["Fleet logistics", "Coordinate terminal locations, shift patterns and mobile visits aligned to your operations."]] },
  { path: "/industries/healthcare-staffing", eyebrow: "Healthcare, homecare & staffing", title: "Screening Coordination That Supports Workforce Onboarding.", intro: "Align collection services with the onboarding needs of healthcare organizations, homecare providers and staffing agencies.", kind: "employer", cta: "Request Healthcare Screening Support", points: [["Organized onboarding", "Coordinate employer authorizations, collection requirements and approved vendor pathways before placements."], ["Multiple sites and start dates", "Share workforce volume and onboarding cycles to arrange realistic collection logistics."], ["Clear responsibilities", "Collection coordination is separate from credential verification, hiring decisions and independent laboratory analysis."]] },
  { path: "/industries/construction", eyebrow: "Construction & industrial employers", title: "Collection Services for Jobsites and Project Mobilization.", intro: "Share project schedules, workforce mobilization plans and suitable collection spaces for construction, manufacturing and industrial teams.", kind: "employer", cta: "Request Jobsite Screening Services", points: [["Project-based coordination", "Share expected headcount, site location and mobilization date for an availability review."], ["Onsite requirements", "Review privacy, site suitability and collection logistics before any mobile visit is arranged."], ["Employer-directed programs", "Match collection types to your written policies, consent procedures and authorized screening partners."]] },
  { path: "/industries/logistics", eyebrow: "Logistics & fleet operators", title: "Screening Services That Keep Your Fleet Moving.", intro: "Coordinate driver and warehouse workforce screening across terminals, distribution centers and routes.", kind: "employer", cta: "Request Fleet Screening Services", points: [["Terminal and depot coverage", "Arrange collections around shift patterns, terminal locations and route schedules."], ["DOT and non-DOT programs", "Coordinate regulated and policy-based collections through one point of contact."], ["Recurring program support", "Set up random program collections and periodic screening aligned to your workforce cycle."]] },
  { path: "/industries/government", eyebrow: "Government agencies", title: "Screening and Collection Services for Public-Sector Teams.", intro: "Coordinate employee screening, specimen collection and mobile collection requests for public agencies and government contractors.", kind: "government", cta: "Request a Proposal", points: [["Agency requirements", "Share your solicitation, program or workplace screening requirements for a tailored response."], ["Mobile collection requests", "Arrange onsite collections for agency locations, subject to confirmed coverage."], ["Procurement-ready process", "Our team responds through a structured procurement inquiry process with clear documentation."]] },
  { path: "/industries/small-business", eyebrow: "Small business screening", title: "A Clearer Start for Your Growing Team.", intro: "Practical pre-employment and periodic collection services without committing to a program that does not fit your business.", kind: "employer", cta: "Open a Business Account", points: [["Start with your actual needs", "Share your workforce size, hiring frequency and the collection requirements your business uses."], ["Convenient coordination", "Arrange individual appointments or group options matched to your schedule."], ["Straightforward account setup", "Business account requests begin a simple review so your program fits your requirements."]] },
  { path: "/partners/laboratories", eyebrow: "Laboratory partnerships", title: "A Local Collection Partner for Laboratories and Screening Networks.", intro: "Explore a collection relationship focused on careful documentation, coordinated specimen handling and reliable communication.", kind: "partner", cta: "Become a Laboratory Partner", points: [["Collection requirements", "Discuss specimen types, orders, kits and laboratory-specific collection instructions."], ["Handling and transport", "Evaluate processing, packaging, transport expectations and applicable qualifications."], ["Independent roles", "The receiving authorized laboratory performs analysis; collection and partner responsibilities are coordinated separately."]] },
  { path: "/partners/tpa-networks", eyebrow: "TPA & collection networks", title: "Build a Thoughtful Collection Network Relationship.", intro: "Register interest in a referral or collection-network arrangement with CELLURAE HEALTH.", kind: "partner", cta: "Register Partnership Interest", points: [["Network qualification", "Review required qualifications, geographic fit and service categories for network participation."], ["Referral coordination", "Discuss authorization, scheduling, collection documentation and communication expectations."], ["Clear agreements", "Network participation is formalized through a written agreement between both parties."]] },
];
export const wellnessImages = { coaching: coachingImage, nutrition: nutritionImage };
