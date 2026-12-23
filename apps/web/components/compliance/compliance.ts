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

const pendingValue = ""

export const schoolIdentity: DisclosureDetail[] = [
  { label: "Name of the school", value: "Sankat Mochan Academy" },
  { label: "Affiliation number", value: pendingValue },
  { label: "School code", value: pendingValue },
  { label: "UDISE No.", value: "09494108957" },
  {
    label: "Complete address",
    value: "Kariya Bajhana,\nKurebhar,\nSultanpur,\nUttar Pradesh",
  },
  { label: "Principal name", value: "Mrs. Jyoti Singh" },
  { label: "Principal qualification", value: "M.Sc. , B.Ed" },
  { label: "School email ID", value: "sankatmochanacademy780@gmail.com" },
  {
    label: "Mobile Numbers",
    value: "8880711168\n7007959556",
  },
  { label: "Classes currently running", value: "PG to Class VIII" },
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
      "The school land at Kariya Bajhana, Kurebhar, Sultanpur is certified under Appendix X by the Tehsildar, Jaisinghpur as a single contiguous plot of 8304 square metres leased to Sankat Mochan Academy.",
    issuingAuthority:
      "Tehsildar, Jaisinghpur, District Sultanpur, Uttar Pradesh (Appendix X – Land Certificate).",
    cbseRequirement:
      "CBSE's affiliation manual requires the land certificate in the prescribed Appendix X format for affiliation-related filings.",
    validityNote:
      "Lease validity: 10 December 2024 to 10 November 2054 (29 Years 11 Months).",
    schoolDetails: [
      { label: "Certificate number", value: "219" },
      { label: "Total land area", value: "8304 Square Metres" },
      { label: "Plot / Khasra numbers", value: "1509, 1510, 1515, 1520, 1515G, 1514" },
      {
        label: "Village / district",
        value: "Kariya Bajhana, Kurebhar / Jaisinghpur, Sultanpur, Uttar Pradesh",
      },
      { label: "Document upload", value: "land_certificate.pdf" },
    ],
  },
  {
    slug: "fire-safety",
    route: "/documents/fire-safety",
    title: "Fire Safety Certificate",
    shortTitle: "Fire Safety",
    description:
      "Sankat Mochan Academy has been granted a Fire Safety Certificate (Fire NOC) by the Chief Fire Officer, Sultanpur, Uttar Pradesh Fire & Emergency Services, valid up to 22 May 2031.",
    issuingAuthority:
      "Uttar Pradesh Fire & Emergency Services — Chief Fire Officer (CFO), Sultanpur.",
    cbseRequirement:
      "CBSE requires a valid fire safety certificate in the school's name. Equipment inspection letters alone are not treated as the certificate.",
    validityNote:
      "5 Years (23 May 2026 – 22 May 2031), subject to continued compliance with prescribed safety conditions.",
    schoolDetails: [
      {
        label: "Certificate number",
        value: "UPFS/2026/199349/SLP/SULTANPUR/1331/CFO",
      },
      { label: "Date of issue", value: "23 May 2026" },
      { label: "Valid up to", value: "22 May 2031" },
      { label: "Occupancy category", value: "Educational Institution" },
      { label: "Issuing authority office", value: "Chief Fire Officer, Sultanpur" },
      { label: "Document upload", value: "fire_safety.pdf" },
    ],
  },
  {
    slug: "water-sanitation",
    route: "/documents/water-sanitation",
    title: "Water, Health and Sanitation Certificate",
    shortTitle: "Water & Sanitation",
    description:
      "Sankat Mochan Academy has been certified by U.P. Jal Nigam (Rural), Sultanpur for safe drinking water facilities and hygienic sanitation arrangements.",
    issuingAuthority:
      "Assistant Engineer, U.P. Jal Nigam (Rural), Sultanpur — Division Office, U.P. Jal Nigam (Rural), Sultanpur.",
    cbseRequirement:
      "CBSE requires a valid safe drinking water and sanitary condition certificate in the prescribed format, accompanied where applicable by supporting public health reports.",
    validityNote: "Validity: 1 Year from the date of certificate (10 November 2026).",
    schoolDetails: [
      { label: "Certificate number", value: "UPJN/AYO/Feb/24/06" },
      { label: "Date of issue", value: "10 November 2026" },
      { label: "Inspection date", value: "08 November 2026" },
      { label: "Water source / remarks", value: "Tube Well (Submersible); test report UPJN/SL/NOV/08/06" },
      { label: "Issuing authority office", value: "U.P. Jal Nigam (Rural), Sultanpur" },
      { label: "Document upload", value: "water.pdf" },
    ],
  },
  {
    slug: "building-safety",
    route: "/documents/building-safety",
    title: "Building Safety Certificate",
    shortTitle: "Building Safety",
    description:
      "The school building of Sankat Mochan Academy has been inspected and certified structurally safe by the Public Works Department (PWD), Sultanpur, for 1 block with G + 3 floors and 16 classrooms.",
    issuingAuthority:
      "Public Works Department (PWD), Sultanpur, Uttar Pradesh — Executive Engineer, PWD Sultanpur (Authorized Building Safety Certifying Authority).",
    cbseRequirement:
      "CBSE requires the building safety certificate in the prescribed format and expects it to mention all school blocks and the number of floors in each block.",
    validityNote: "Validity: 5 Years from the certificate issue date (08 May 2026).",
    schoolDetails: [
      { label: "Certificate number", value: "29" },
      { label: "Date of issue", value: "08 May 2026" },
      { label: "Inspection date", value: "04 May 2026" },
      { label: "Covered blocks / floors", value: "1 Block, G + 3 Floors, 16 Classrooms" },
      { label: "Built-up area", value: "3466 Sq. Metres" },
      { label: "Document upload", value: "building_certificate.pdf" },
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
      "School building, classrooms, laboratories, toilet facilities, tubewell and CWSN toilets.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "Staff Statement",
    description:
      "Staff details published alongside the official Staff Statement PDF.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "School Managing Committee",
    description:
      "School Managing Committee members and designations.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "Parents Teachers Association",
    description:
      "PTA Executive Committee office bearers and representatives.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "POCSO Committee",
    description:
      "POCSO / Internal Complaints Committee members and school safety measures.",
    status: "pending",
    meta: "Supporting public disclosure document",
  },
  {
    title: "Transfer Certificate Format",
    description:
      "Official Transfer Certificate format uploaded by the school.",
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
      "Fee Structure (Session 2025-26) with class-wise admission and tuition fees.",
    status: "pending",
  },
  {
    title: "Annual Academic Calendar",
    description:
      "Academic Session 2026–27 with major events, national celebrations, and religious & cultural celebrations.",
    status: "pending",
  },
  {
    title: "Holiday List",
    description:
      "Government holiday list applicable for the academic session 2026.",
    status: "pending",
  },
]

export const staffSnapshot: DisclosureDetail[] = [
  { label: "Principal", value: "01" },
  { label: "Total number of teachers", value: "21" },
  { label: "TGT", value: "07" },
  { label: "NTT", value: "03" },
  { label: "Counseller", value: "01" },
  { label: "Librarian", value: "01" },
  { label: "Special Educator", value: "01" },
  { label: "TRT", value: "06" },
  { label: "PTI", value: "01" },
]

export const infrastructureSnapshot: DisclosureDetail[] = [
  { label: "Running Classrooms", value: "11\n25 × 20 ft" },
  { label: "Vacant Classrooms", value: "7\n25 × 20 ft" },
  { label: "Composite Science Lab", value: "1\n30 × 20 ft" },
  { label: "Physics Laboratory", value: "1\n30 × 20 ft" },
  { label: "Chemistry Laboratory", value: "1\n30 × 20 ft" },
  { label: "Biology Laboratory", value: "1\n30 × 20 ft" },
  { label: "Computer Laboratory", value: "1\n30 × 20 ft" },
  { label: "Mathematics Laboratory", value: "1\n30 × 20 ft" },
  { label: "Total labs", value: "06" },
  { label: "Library", value: "1\n41 × 30 ft" },
  { label: "Boys toilets", value: "6" },
  { label: "Girls toilets", value: "5" },
  { label: "Staff toilets", value: "2" },
  { label: "CWSN toilets", value: "Boys: 5\nGirls: 4" },
]

export { legalPages } from "./legalPolicies"

export function getCertificateBySlug(slug: string) {
  return certificatePages.find((certificate) => certificate.slug === slug)
}