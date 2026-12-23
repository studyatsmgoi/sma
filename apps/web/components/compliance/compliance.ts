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
  { label: "UDISE No.", value: "09494108957" },
  {
    label: "Complete address",
    value: "Kariya Bajhna, Sultanpur, Uttar Pradesh, India",
  },
  { label: "Principal name", value: "Mrs. Jyoti Singh" },
  { label: "Principal qualification", value: "M.Sc. B.Ed" },
  { label: "School email ID", value: "contact@sankatmochanacademy.com" },
  {
    label: "Contact details",
    value: "+91 9198634977, +91 8960788977",
  },
  { label: "Classes currently running", value: "LKG to Class VIII" },
  { label: "School working hours", value: "6 hours" },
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
      "Suggestive formats for land, building safety, fire safety, potable water and sanitation, recognition, and society registration.",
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
      "CBSE's affiliation manual requires the land certificate in the prescribed Appendix X format for affiliation-related filings.",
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
      "The valid fire safety certificate should be issued in the school's name by the competent fire authority and remain available for public disclosure.",
    issuingAuthority:
      "Government Fire Safety Department or authorized officer of the competent local body, such as a Municipal Corporation.",
    cbseRequirement:
      "CBSE requires a valid fire safety certificate in the school's name. Equipment inspection letters alone are not treated as the certificate.",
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
      "Safe drinking water and sanitary conditions should be certified by the competent authority and displayed alongside the school's public disclosures.",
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
    title: "Recognition Certificate under RTE Act",
    description:
      "Display the recognition certificate and renewal details, where applicable.",
    status: "pending",
    meta: "Required under Appendix IX of Circular 03/2021",
  },
  {
    title: "Building Safety Certificate",
    description:
      "Published copy and details of the building safety certificate.",
    status: "pending",
    meta: "Certificate page available",
  },
  {
    title: "Fire Safety Certificate",
    description:
      "Published copy and details of the fire safety certificate.",
    status: "pending",
    meta: "Certificate page available",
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
      "Published copy and details of the potable water and sanitation certificate.",
    status: "pending",
    meta: "Certificate page available",
  },
]

export const additionalComplianceResources: DisclosureResource[] = [
  {
    title: "Land Certificate",
    description:
      "Published copy and details of the land certificate for the school campus.",
    status: "pending",
    meta: "Required in affiliation documentation under CBSE Circular 12/2022",
  },
  {
    title: "Infrastructure Details",
    description:
      "Public infrastructure details for campus facilities, classrooms, labs, and amenities.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "Staff Statement",
    description:
      "Staff statement with role-wise details for public disclosure.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "School Management Committee",
    description:
      "Public-facing SMC details and supporting document for disclosure.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "Parents Teachers Association",
    description:
      "PTA details and supporting document for public disclosure.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "POCSO Committee",
    description:
      "POCSO committee details and supporting document for public disclosure.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "Transfer Certificate Format",
    description:
      "Format of the school transfer certificate for public reference.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "CBSE Circular 04/2025 (NOC Clarification)",
    description:
      "CBSE circular clarifying NOC-related requirements for affiliation in certain cases/states.",
    status: "pending",
    meta: "Official CBSE circular (local copy attached)",
  },
]

export const academicResources: DisclosureResource[] = [
  {
    title: "Fee Structure",
    description:
      "Current fee structure published for parents and visitors.",
    status: "pending",
  },
  {
    title: "Annual Academic Calendar",
    description:
      "Academic calendar for the current session.",
    status: "pending",
  },
  {
    title: "Holiday List",
    description:
      "Holiday list for the current session.",
    status: "pending",
  },
]

export const staffSnapshot: DisclosureDetail[] = [
  { label: "Principal", value: "01" },
  { label: "Total number of teachers", value: "21" },
  { label: "TGT", value: "07" },
  { label: "NTT", value: "03" },
  { label: "Counsellor", value: "01" },
  { label: "Librarian", value: "01" },
  { label: "Special educator", value: "01" },
  { label: "TRT", value: "06" },
  { label: "PTI", value: "01" },
]

export const infrastructureSnapshot: DisclosureDetail[] = [
  { label: "Total campus area (sq. mtr)", value: "6800" },
  { label: "Classrooms: count and size", value: "40 & 25X20" },
  { label: "Total labs", value: "06" },
  { label: "Internet facility", value: "AVAILABLE" },
  { label: "Girls toilets", value: "7" },
  { label: "Boys toilets", value: "6" },
]

export { legalPages } from "./legalPolicies"

export function getCertificateBySlug(slug: string) {
  return certificatePages.find((certificate) => certificate.slug === slug)
}