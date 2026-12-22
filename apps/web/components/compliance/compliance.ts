export type DisclosureDetail = {
  label: string
  value: string
}

export type DisclosureResource = {
  title: string
  description: string
  href?: string
  status?: "available" | "pending"
  meta?: string
  external?: boolean
}

export type CertificateRecord = {
  slug: "land" | "fire-safety" | "water-sanitation" | "building-safety"
  route: string
  title: string
  shortTitle: string
  description: string
  issuingAuthority: string
  cbseRequirement: string
  validityNote: string
  schoolDetails: DisclosureDetail[]
}

const pendingValue = "To be updated by school administration"

export const schoolIdentity: DisclosureDetail[] = [
  { label: "Name of the school", value: "Sankat Mochan Academy" },
  { label: "Affiliation number", value: pendingValue },
  { label: "School code", value: pendingValue },
  {
    label: "Complete address",
    value: "Kariya Bajhna, Sultanpur, Uttar Pradesh, India",
  },
  { label: "Principal name", value: "Mrs.Jyoti Singh" },
  { label: "Principal qualification", value: pendingValue },
  { label: "School email ID", value: "contact@sankatmochanacademy.com" },
  {
    label: "Contact details",
    value: "+91 9198634977, +91 8960788977",
  },
]

export const affiliationStatusDetails: DisclosureDetail[] = [
  {
    label: "Current public status",
    value:
      "As informed by school management, the school is applying for CBSE affiliation. Until affiliation is granted and reflected by CBSE, the school should not be treated as CBSE-affiliated.",
  },
  {
    label: "Affiliation number",
    value: "Not yet allotted / update after grant",
  },
  { label: "School code", value: "Not yet allotted / update after grant" },
  {
    label: "Official verification",
    value:
      "Parents and visitors should verify affiliation status only through the official CBSE affiliated-school search when available.",
  },
  {
    label: "Period of affiliation",
    value: "To be updated only after official grant",
  },
  { label: "Last reviewed on website", value: pendingValue },
]

export const cbseReferenceLinks: DisclosureResource[] = [
  {
    title: "CBSE Circular 03/2021",
    description:
      "Appendix IX introduced the Mandatory Public Disclosure format for affiliated schools.",
    href: "https://saras.cbse.gov.in/SARAS/Circulars/Circular3.pdf",
    status: "available",
    meta: "Official CBSE SARAS circular",
    external: true,
  },
  {
    title: "CBSE Circular 09/2021",
    description:
      "Schools are directed to place Mandatory Public Disclosure prominently on the home page for stakeholder access.",
    href: "https://www.cbse.gov.in/cbsenew/documents/Circular_Merged_01_08012025.pdf",
    status: "available",
    meta: "Official CBSE circular compilation carrying the 21 May 2021 direction",
    external: true,
  },
  {
    title: "CBSE Circular 12/2022",
    description:
      "Suggestive formats for land, building safety, fire safety, potable water and sanitation, NOC, recognition, and society registration.",
    href: "https://saras.cbse.gov.in/SARAS/Circulars/Circular12_2022.pdf",
    status: "available",
    meta: "Official CBSE SARAS circular",
    external: true,
  },
  {
    title: "CBSE Safety & Infrastructure Guidance",
    description:
      "Current CBSE guidance on safety, hygiene, water, fire safety, and building safety obligations.",
    href: "https://www.cbse.gov.in/cbsenew/safety.html",
    status: "available",
    meta: "Official CBSE website",
    external: true,
  },
]

export const certificatePages: CertificateRecord[] = [
  {
    slug: "land",
    route: "/documents/land",
    title: "Land Certificate",
    shortTitle: "Land",
    description:
      "Land ownership and site details should be published in the prescribed format and kept current for affiliation and stakeholder verification.",
    issuingAuthority:
      "DM / ADM / SDM / Tehsildar / Naib Tehsildar / Registrar / Sub-Registrar or equivalent competent land authority.",
    cbseRequirement:
      "CBSE&apos;s affiliation manual requires the land certificate in the prescribed Appendix X format for affiliation-related filings.",
    validityNote:
      "The certificate should be issued in the prescribed format and updated as required for the relevant affiliation process.",
    schoolDetails: [
      { label: "Certificate number", value: pendingValue },
      { label: "Date of issue", value: pendingValue },
      { label: "Land area", value: pendingValue },
      { label: "Plot / survey details", value: pendingValue },
      {
        label: "Village / district",
        value: "Kariya Bajhna, Sultanpur, Uttar Pradesh",
      },
      {
        label: "Document upload",
        value: "Pending upload of self-attested copy",
      },
    ],
  },
  {
    slug: "fire-safety",
    route: "/documents/fire-safety",
    title: "Fire Safety Certificate",
    shortTitle: "Fire Safety",
    description:
      "The valid fire safety certificate should be issued in the school’s name by the competent fire authority and remain available for public disclosure.",
    issuingAuthority:
      "Government Fire Safety Department or authorized officer of the competent local body, such as a Municipal Corporation.",
    cbseRequirement:
      "CBSE requires a valid fire safety certificate in the school’s name. Equipment inspection letters alone are not treated as the certificate.",
    validityNote:
      "The certificate should remain valid as on the relevant date of submission and public display.",
    schoolDetails: [
      { label: "Certificate number", value: pendingValue },
      { label: "Date of issue", value: pendingValue },
      { label: "Valid up to", value: pendingValue },
      {
        label: "Issued in favour of",
        value: "Sankat Mochan Group Of Institutions",
      },
      { label: "Issuing authority office", value: pendingValue },
      {
        label: "Document upload",
        value: "Pending upload of self-attested copy",
      },
    ],
  },
  {
    slug: "water-sanitation",
    route: "/documents/water-sanitation",
    title: "Water, Health and Sanitation Certificate",
    shortTitle: "Water & Sanitation",
    description:
      "Safe drinking water and sanitary conditions should be certified by the competent authority and displayed alongside the school’s public disclosures.",
    issuingAuthority:
      "Officer not below the rank prescribed by CBSE, usually from Government Public Health Engineering Department or authorized local body authority.",
    cbseRequirement:
      "CBSE requires a valid safe drinking water and sanitary condition certificate in the prescribed format, accompanied where applicable by supporting public health reports.",
    validityNote:
      "The school should maintain valid sanitation and potable water certification and update the public record when renewed.",
    schoolDetails: [
      { label: "Certificate number", value: pendingValue },
      { label: "Date of issue", value: pendingValue },
      { label: "Valid up to", value: pendingValue },
      { label: "Water source / remarks", value: pendingValue },
      { label: "Issuing authority office", value: pendingValue },
      {
        label: "Document upload",
        value: "Pending upload of self-attested copy",
      },
    ],
  },
  {
    slug: "building-safety",
    route: "/documents/building-safety",
    title: "Building Safety Certificate",
    shortTitle: "Building Safety",
    description:
      "The building safety certificate should cover all school blocks and floors and be issued by the competent government engineering authority.",
    issuingAuthority:
      "Officer not below the rank of Assistant Engineer from the competent Government Works Department.",
    cbseRequirement:
      "CBSE requires the building safety certificate in the prescribed format and expects it to mention all school blocks and the number of floors in each block.",
    validityNote:
      "The school should keep the certificate current and update the disclosure page whenever a new certificate is issued.",
    schoolDetails: [
      { label: "Certificate number", value: pendingValue },
      { label: "Date of issue", value: pendingValue },
      { label: "Valid up to", value: pendingValue },
      { label: "Covered blocks / floors", value: pendingValue },
      { label: "Issuing authority office", value: pendingValue },
      {
        label: "Document upload",
        value: "Pending upload of self-attested copy",
      },
    ],
  },
]

export const disclosureDocuments: DisclosureResource[] = [
  {
    title: "Affiliation / Upgradation / Extension Letter",
    description:
      "Upload the latest affiliation, upgradation, or extension letter issued by CBSE.",
    status: "pending",
    meta: "Required under Appendix IX of Circular 03/2021",
  },
  {
    title: "Society / Trust / Company Registration",
    description:
      "Publish the valid registration or renewal certificate of the entity running the school.",
    status: "pending",
    meta: "Required under Appendix IX of Circular 03/2021",
  },
  {
    title: "No Objection Certificate (NOC)",
    description:
      "Display the NOC issued by the State Government or UT authority, where applicable.",
    status: "pending",
    meta: "Required under Appendix IX of Circular 03/2021",
  },
  {
    title: "Recognition Certificate under RTE Act",
    description:
      "Display the recognition certificate and renewal details, where applicable.",
    status: "pending",
    meta: "Required under Appendix IX of Circular 03/2021",
  },
  {
    title: "Building Safety Certificate",
    description:
      "Dedicated page for building safety certificate details and future document upload.",
    status: "pending",
    meta: "Certificate route ready",
  },
  {
    title: "Fire Safety Certificate",
    description:
      "Dedicated page for fire safety certificate details and future document upload.",
    status: "pending",
    meta: "Certificate route ready",
  },
  {
    title: "DEO Certificate / School Self-Certification",
    description:
      "Publish the district education authority certificate or self-certification submitted to CBSE, as applicable.",
    status: "pending",
    meta: "Required under Appendix IX of Circular 03/2021",
  },
  {
    title: "Water, Health and Sanitation Certificate",
    description:
      "Dedicated page for potable water and sanitation certification details and future upload.",
    status: "pending",
    meta: "Certificate route ready",
  },
]

export const additionalComplianceResources: DisclosureResource[] = [
  {
    title: "Land Certificate",
    description:
      "Dedicated route for land certification details, ready for the prescribed certificate upload.",
    status: "pending",
    meta: "Required in affiliation documentation under CBSE Circular 12/2022",
  }
]

export const websiteInformationResources: DisclosureResource[] = [
 
  {
    title: "Staff Details",
    description:
      "Teacher and school-support staffing page prepared for qualifications, counts, and role-wise updates.",
    status: "pending",
    meta: "Supports clause 2.4.9 website information expectations",
  },
 
  {
    title: "Infrastructure Details",
    description:
      "Extended infrastructure page for campus facilities, accessibility, classrooms, labs, and amenities.",
    status: "pending",
    meta: "Supports clause 2.4.9 and inspection-readiness visibility",
  },
 
  {
    title: "Annual Report",
    description:
      "Annual report page aligned to the broad items CBSE expects schools to post on the website each year.",
    status: "pending",
    meta: "Update every year with verified school records",
  },
]

export const academicResources: DisclosureResource[] = [
  {
    title: "Fee Structure",
    description:
      "Current fee structure and update instructions for annual publication.",
    status: "pending",
  },
  {
    title: "Annual Academic Calendar",
    description:
      "Academic cycle milestones and sections prepared for yearly updates.",
    status: "pending",
  },
  {
    title: "School Management Committee",
    description:
      "Public-facing SMC roster page ready for verified member details.",
    status: "pending",
  },
  {
    title: "Parents Teachers Association",
    description: "PTA member listing page prepared for annual updates.",
    status: "pending",
  },
  {
    title: "Last Three-Year Board Results",
    description:
      "Result disclosure page ready for verified year-wise statistics.",
    status: "pending",
  },
]

export const staffSnapshot: DisclosureDetail[] = [
  { label: "Principal", value: "Mrs.Jyoti Singh" },
  { label: "Total number of teachers", value: "24" },
  { label: "PGT", value: "5" },
  { label: "TGT", value: "10" },
  { label: "PRT", value: "10" },
  { label: "Teachers section ratio", value: "Teacher 1:35 Students" },
  { label: "Special educator", value: pendingValue },
  { label: "Counsellor / wellness teacher", value: pendingValue },
]

export const staffDetailRows: DisclosureDetail[] = [
  { label: "Principal name and qualification", value: pendingValue },
  { label: "Vice principal / head of school", value: pendingValue },
  { label: "Total teaching staff", value: pendingValue },
  { label: "PGT count", value: pendingValue },
  { label: "TGT count", value: pendingValue },
  { label: "PRT count", value: pendingValue },
  { label: "Special educator", value: pendingValue },
  { label: "Counsellor / wellness teacher", value: pendingValue },
  { label: "Physical education staff", value: pendingValue },
  { label: "Librarian", value: pendingValue },
  {
    label: "Qualification summary",
    value: "Publish staff qualifications and role-wise details here.",
  },
  { label: "Last updated", value: pendingValue },
]

export const infrastructureSnapshot: DisclosureDetail[] = [
  { label: "Total campus area (sq. mtr)", value: "6800" },
  { label: "Classrooms: count and size", value: "40 & 25X20" },
  { label: "Laboratories including computer labs", value: pendingValue },
  { label: "Internet facility", value: "AVAILABLE" },
  { label: "Girls toilets", value: "7" },
  { label: "Boys toilets", value: "6" },
  { label: "Inspection / infrastructure video link", value: pendingValue },
]

export const infrastructureDetailRows: DisclosureDetail[] = [
  { label: "Total campus area", value: pendingValue },
  { label: "Built-up area", value: pendingValue },
  { label: "Number of classroom blocks", value: pendingValue },
  { label: "Classroom count and average size", value: pendingValue },
  { label: "Science / computer laboratories", value: pendingValue },
  { label: "Library and reading resources", value: pendingValue },
  { label: "Playground / sports facilities", value: pendingValue },
  { label: "Drinking water facilities", value: pendingValue },
  { label: "Girls toilets", value: pendingValue },
  { label: "Boys toilets", value: pendingValue },
  { label: "CWSN access / ramps / lifts", value: pendingValue },
  { label: "Internet and digital infrastructure", value: pendingValue },
]

export const studentStrengthRows: DisclosureDetail[] = [
  { label: "Pre-primary / foundational classes", value: pendingValue },
  { label: "Class I to V", value: pendingValue },
  { label: "Class VI to VIII", value: pendingValue },
  { label: "Class IX to X", value: pendingValue },
  { label: "Class XI to XII", value: pendingValue },
  { label: "Total enrolled students", value: pendingValue },
  { label: "Sections per class", value: pendingValue },
  { label: "Last updated", value: pendingValue },
]

export const transferCertificateResources: DisclosureResource[] = [
  {
    title: "Current Session Transfer Certificates",
    description:
      "Upload issued transfer certificate copies or the school’s approved public-access record for the current session.",
    status: "pending",
    meta: "Update with actual transfer certificate records once available",
  },
  {
    title: "Previous Session Transfer Certificates",
    description:
      "Archive issued transfer certificate copies or the approved public-access record for the previous session.",
    status: "pending",
    meta: "Maintain consistency with school records and legal review",
  },
]

export const annualReportOverview: DisclosureDetail[] = [
  { label: "Reporting year", value: pendingValue },
  { label: "Affiliation status during reporting year", value: pendingValue },
  { label: "Total students", value: pendingValue },
  { label: "Total teachers", value: pendingValue },
  {
    label: "Academic calendar reference",
    value: "Link or summary to be updated by school administration",
  },
  { label: "Publication date", value: pendingValue },
]

export const annualReportSections = [
  {
    title: "What the annual report should include",
    paragraphs: [
      "CBSE’s website guidance expects the annual report to carry broad information such as name and contact details of the school, affiliation status, period of affiliation where applicable, infrastructure details, academic calendar, teacher qualifications, academic achievements, PTA activities, important SMC decisions, number of students, and other institutional updates.",
      "This page is prepared as the public annual-report route so the school can publish verified yearly information in one place.",
    ],
  },
  {
    title: "How to use this page",
    paragraphs: [
      "Update this page after finalizing the yearly report and keep the figures consistent with the public disclosure page, OASIS data, staff records, and board-result records.",
      "Do not post estimated or draft numbers. The annual report should reflect the school’s approved final record for that year.",
    ],
  },
] as const

export const feeStructureRows: DisclosureDetail[] = [
  {
    label: "Nursery to Class V",
    value:
      "Publish approved tuition, annual, transport, and activity charges here.",
  },
  {
    label: "Class VI to VIII",
    value:
      "Publish approved tuition, annual, transport, and activity charges here.",
  },
  {
    label: "Class IX to X",
    value:
      "Publish approved tuition, annual, exam, laboratory, and transport charges here.",
  },
  {
    label: "Class XI to XII",
    value:
      "Publish approved tuition, annual, stream-specific, laboratory, and transport charges here.",
  },
]

export const academicCalendarRows: DisclosureDetail[] = [
  {
    label: "Session start",
    value: "Update with the official opening date of the academic year.",
  },
  {
    label: "Periodic assessments",
    value: "Insert term-wise assessment windows approved by the school.",
  },
  {
    label: "Half-yearly examinations",
    value: "Insert the planned examination schedule.",
  },
  {
    label: "Annual examinations",
    value: "Insert the planned examination schedule.",
  },
  {
    label: "Vacations and holidays",
    value:
      "Publish the current session holiday calendar approved by the school.",
  },
  {
    label: "Parent-teacher meetings",
    value: "Publish meeting dates for each term or reporting cycle.",
  },
]

export const smcMembers: DisclosureDetail[] = [
  { label: "Chairperson", value: pendingValue },
  { label: "Manager / Secretary", value: pendingValue },
  { label: "Principal", value: pendingValue },
  { label: "Teacher representative 1", value: pendingValue },
  { label: "Teacher representative 2", value: pendingValue },
  { label: "Parent representative 1", value: pendingValue },
  { label: "Parent representative 2", value: pendingValue },
  { label: "Education / society nominee", value: pendingValue },
]

export const ptaMembers: DisclosureDetail[] = [
  { label: "PTA president", value: pendingValue },
  { label: "PTA vice president", value: pendingValue },
  { label: "PTA secretary", value: pendingValue },
  { label: "Teacher representatives", value: pendingValue },
  { label: "Parent representatives", value: pendingValue },
  {
    label: "Meeting frequency",
    value: "Update with the approved PTA meeting cycle.",
  },
]

export const boardResultsRows: DisclosureDetail[] = [
  {
    label: "Most recent academic year",
    value:
      "Publish class-wise appeared, passed, pass percentage, and distinctions.",
  },
  {
    label: "Previous academic year",
    value:
      "Publish class-wise appeared, passed, pass percentage, and distinctions.",
  },
  {
    label: "Third previous academic year",
    value:
      "Publish class-wise appeared, passed, pass percentage, and distinctions.",
  },
]

export { legalPages } from "./legalPolicies"

export function getCertificateBySlug(slug: string) {
  return certificatePages.find((certificate) => certificate.slug === slug)
}
