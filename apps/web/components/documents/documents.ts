import type { DisclosureDetail } from "@/components/compliance/compliance"
import {
  academicResources,
  additionalComplianceResources,
  certificatePages,
  disclosureDocuments,
} from "@/components/compliance/compliance"
import type { DocumentTable } from "./DocumentTables"

export type DocumentAttachment = {
  label: string
  href: string
  format?: string
  external?: boolean
}

export type DocumentSection = {
  title: string
  paragraphs: string[]
}

export type PublicDocument = {
  slug: string
  title: string
  category: string
  description: string
  details: DisclosureDetail[]
  sections: DocumentSection[]
  tables: DocumentTable[]
  attachments: DocumentAttachment[]
}

const pendingValue = ""

export const feeStructureTable: DocumentTable = {
  title: "Fee Structure (Session 2025-26)",
  columns: ["Class", "Admission Fee (Yearly)", "Tuition Fee (Monthly)"],
  rows: [
    ["Nursery", "₹3000", "₹1000"],
    ["LKG", "₹3000", "₹1050"],
    ["UKG", "₹3000", "₹1050"],
    ["Class I", "₹3000", "₹1100"],
    ["Class II", "₹3000", "₹1100"],
    ["Class III", "₹3000", "₹1150"],
    ["Class IV", "₹3000", "₹1150"],
    ["Class V", "₹3000", "₹1150"],
    ["Class VI", "₹3000", "₹1200"],
    ["Class VII", "₹3000", "₹1200"],
    ["Class VIII", "₹3000", "₹1200"],
  ],
}

export const infrastructureTables: DocumentTable[] = [
  {
    title: "School Building & Infrastructure",
    columns: ["Facility", "Quantity", "Size"],
    rows: [
      ["Principal Office", "1", "15 × 15 ft"],
      ["Office", "1", "20 × 30 ft"],
      ["Running Classrooms", "11", "25 × 20 ft"],
      ["Staff Room", "1", "20 × 15 ft"],
      ["Sports Room", "1", "25 × 20 ft"],
      ["Store Rooms", "2", "16 × 16 ft"],
      ["Library", "1", "41 × 30 ft"],
      ["Composite Science Lab", "1", "30 × 20 ft"],
      ["Physics Laboratory", "1", "30 × 20 ft"],
      ["Chemistry Laboratory", "1", "30 × 20 ft"],
      ["Biology Laboratory", "1", "30 × 20 ft"],
      ["Computer Laboratory", "1", "30 × 20 ft"],
      ["Mathematics Laboratory", "1", "30 × 20 ft"],
      ["Music Room", "1", "25 × 20 ft"],
      ["Medical / Sick Room", "1", "20 × 15 ft"],
      ["Visitor Room", "1", "25 × 10 ft"],
      ["Reception Room", "1", "25 × 10 ft"],
      ["Guard Room", "1", "15 × 10 ft"],
      ["Vacant Classrooms", "7", "25 × 20 ft"],
      ["Audio Visual Room", "1", "15 × 15 ft"],
    ],
  },
  {
    title: "Toilet Facilities",
    columns: ["Facility", "Quantity"],
    rows: [
      ["Boys Toilets", "6"],
      ["Girls Toilets", "5"],
      ["Staff Toilets", "2"],
      ["Boys Urinals", "5"],
      ["Girls Urinals", "4"],
      ["Staff Urinals", "2"],
    ],
  },
  {
    title: "Tubewell",
    columns: ["Location", "Quantity"],
    rows: [
      ["Boys", "3"],
      ["Girls", "3"],
      ["Staff", "2"],
    ],
  },
  {
    title: "CWSN Toilets",
    columns: ["Location", "Quantity"],
    rows: [
      ["Boys", "5"],
      ["Girls", "4"],
    ],
  },
]

export const schoolManagingCommitteeTable: DocumentTable = {
  title: "School Managing Committee",
  columns: ["S.No.", "Name", "Designation"],
  rows: [
    ["1", "Aruna Singh", "President"],
    ["2", "Rahul Kumar Maurya", "Manager"],
    ["3", "Jyoti Singh", "Principal / Member Secretary"],
    ["4", "Shrimati Kalpana Singh", "Member"],
    ["5", "Bina Yadav", "Parent Member"],
    ["6", "Priti Pandey", "Parent Member"],
    ["7", "Anjali Yadav", "Teacher Representative"],
    ["8", "Akash Singh", "Teacher Representative"],
    ["9", "Shri Rajeshwari Shukla", "Nominated Member"],
    ["10", "Manoj Kumar Pandey", "Nominated Member"],
    ["11", "Dr. Ajay Prakash Yadav", "Nominated Member"],
  ],
}

const ptaSections: DocumentSection[] = [
  { title: "Chairperson", paragraphs: ["Jyoti Singh", "Principal"] },
  {
    title: "Vice Chairperson",
    paragraphs: ["Priti Pandey", "Parent Representative"],
  },
  { title: "Academic Head", paragraphs: ["Anupriya Verma"] },
  {
    title: "Parent Representatives",
    paragraphs: [
      "Bina Yadav",
      "Jyoti Pandey",
      "Rahul Pandey",
      "Hina Habib Khan",
      "Harikesh Kumar",
    ],
  },
  {
    title: "Teacher Representatives",
    paragraphs: [
      "Mansi Singh",
      "Supriya Singh",
      "Anuradha Shukla",
      "Akash Singh",
      "Shashi Pandey",
    ],
  },
]

export const ptaDetails: DisclosureDetail[] = [
  { label: "Chairperson", value: "Jyoti Singh\nPrincipal" },
  { label: "Vice Chairperson", value: "Priti Pandey\nParent Representative" },
  { label: "Academic Head", value: "Anupriya Verma" },
  {
    label: "Parent Representatives",
    value:
      "Bina Yadav\nJyoti Pandey\nRahul Pandey\nHina Habib Khan\nHarikesh Kumar",
  },
  {
    label: "Teacher Representatives",
    value:
      "Mansi Singh\nSupriya Singh\nAnuradha Shukla\nAkash Singh\nShashi Pandey",
  },
]

const pocsoSections: DocumentSection[] = [
  { title: "Academy Head", paragraphs: ["Anupriya Verma"] },
  {
    title: "Members",
    paragraphs: [
      "Mansi Singh",
      "Supriya Singh",
      "Anuradha Shukla",
      "Akash Singh",
      "Shashi Pandey",
    ],
  },
  {
    title: "School Safety Measures",
    paragraphs: [
      "• Monthly Gender Sensitization Programmes",
      "• Teachers' POCSO Workshops",
      "• Student Awareness Workshops",
      "• Complaint Box Facility",
      "• Self Defence Training",
      "• CCTV Surveillance across School Campus",
    ],
  },
]

export const pocsoDetails: DisclosureDetail[] = [
  { label: "Academy Head", value: "Anupriya Verma" },
  {
    label: "Members",
    value:
      "Mansi Singh\nSupriya Singh\nAnuradha Shukla\nAkash Singh\nShashi Pandey",
  },
  {
    label: "School Safety Measures",
    value:
      "• Monthly Gender Sensitization Programmes\n• Teachers' POCSO Workshops\n• Student Awareness Workshops\n• Complaint Box Facility\n• Self Defence Training\n• CCTV Surveillance across School Campus",
  },
]

const staffNames = [
  "Jyoti Singh",
  "Deepak Kumar",
  "Satish Kumar",
  "Anupriya Verma",
  "Sunil Kumar",
  "Ankit Kumar Mishra",
  "Anshuman Singh",
  "Shravan Singh",
  "Rustam Ali",
  "Mansi Singh",
  "Supriya Singh",
  "Anuradha Shukla",
  "Ashish Singh",
  "Sangeeta Shukla",
  "Hemlata Mishra",
  "Anjali Yadav",
  "Hina Habib Khan",
  "Prashant Chandra",
  "Sunita",
  "Harsh Tiwari",
]

export const staffTable: DocumentTable = {
  title: "Staff Details",
  columns: ["S.No.", "Name"],
  rows: staffNames.map((name, index) => [String(index + 1), name]),
}

export const academicCalendarSections: DocumentSection[] = [
  {
    title: "Major Events",
    paragraphs: [
      "• New Academic Session",
      "• Four Unit Tests",
      "• Parent Teacher Meetings",
      "• Summer Vacation",
      "• School Reopening",
      "• Half Yearly Examination",
      "• Award Ceremony",
      "• Children's Day Celebration",
      "• Sports Day",
      "• Winter Vacation",
      "• Annual Examination",
      "• Co-curricular Activities",
    ],
  },
  {
    title: "National Celebrations",
    paragraphs: [
      "Republic Day",
      "Independence Day",
      "Gandhi Jayanti",
      "Dr Ambedkar Jayanti",
      "Sardar Patel Jayanti",
      "Teachers Day",
      "Children's Day",
    ],
  },
  {
    title: "Religious & Cultural Celebrations",
    paragraphs: [
      "Ram Navami",
      "Holi",
      "Diwali",
      "Dussehra",
      "Raksha Bandhan",
      "Janmashtami",
      "Muharram",
      "Id-ul-Zuha",
      "Buddha Purnima",
      "Christmas",
      "Makar Sankranti",
      "Mahashivratri",
      "Guru Nanak Jayanti",
      "Bhai Dooj",
      "Govardhan Puja",
      "Vishwakarma Puja",
      "Barawafat",
      "Chhath Puja",
      "Valmiki Jayanti",
      "Teg Bahadur Shaheed Diwas",
    ],
  },
]

const documentSlugByTitle: Record<string, string> = {
  "Affiliation / Upgradation / Extension Letter": "affiliation-letter",
  "Society / Trust / Company Registration": "society-registration",
  "Recognition Certificate under RTE Act": "recognition-certificate",
  "Building Safety Certificate": "building-safety",
  "Fire Safety Certificate": "fire-safety",
  "DEO Certificate / School Self-Certification": "self-certification",
  "Water, Health and Sanitation Certificate": "water-sanitation",
  "Land Certificate": "land",
  "Infrastructure Details": "infrastructure-details",
  "Staff Statement": "staff-statement",
  "School Managing Committee": "school-management-committee",
  "School Management Committee": "school-management-committee",
  "Parents Teachers Association": "parents-teachers-association",
  "POCSO Committee": "pocso-committee",
  "Transfer Certificate Format": "transfer-certificate-format",
  "CBSE Circular 04/2025 (NOC Clarification)": "cbse-noc-circular",
  "Fee Structure": "fee-structure",
  "Annual Academic Calendar": "annual-academic-calendar",
  "Holiday List": "holiday-list",
}

function documentSlug(title: string): string {
  return documentSlugByTitle[title] ?? title
}

const certificateBySlug = new Map<string, (typeof certificatePages)[number]>(
  certificatePages.map((certificate) => [certificate.slug, certificate])
)

function certificateDetails(slug: string): DisclosureDetail[] {
  const certificate = certificateBySlug.get(slug)
  if (!certificate) return []

  return [
    { label: "Issuing authority", value: certificate.issuingAuthority },
    {
      label: "CBSE requirement",
      value: certificate.cbseRequirement.replaceAll("&apos;", "'"),
    },
    { label: "Validity note", value: certificate.validityNote },
    ...certificate.schoolDetails
      .filter((detail) => detail.label !== "Document upload")
      .map((detail) => ({
        label: detail.label,
        value:
          detail.value === "Pending upload of self-attested copy"
            ? pendingValue
            : detail.value,
      })),
  ]
}

function resourceDescription(title: string): string {
  const resource = [
    ...disclosureDocuments,
    ...additionalComplianceResources,
    ...academicResources,
  ].find((item) => item.title === title)

  return resource?.description ?? pendingValue
}

function resourceDocument(
  title: string,
  slug: string,
  attachments: DocumentAttachment[] = [],
  category = "Public Disclosure",
  sections?: DocumentSection[],
  details: DisclosureDetail[] = [],
  tables: DocumentTable[] = []
): PublicDocument {
  const description = resourceDescription(title)

  return {
    slug,
    title,
    category,
    description,
    details: [
      {
        label: "Document status",
        value:
          attachments.length > 0
            ? "Published copy available on this page."
            : pendingValue,
      },
      ...details,
    ],
    sections:
      sections && sections.length > 0
        ? sections
        : description
          ? [{ title: "About this document", paragraphs: [description] }]
          : [],
    tables,
    attachments,
  }
}

function certificateDocument(
  title: string,
  slug: string,
  attachments: DocumentAttachment[] = [],
  sections?: DocumentSection[],
  details: DisclosureDetail[] = [],
  tables: DocumentTable[] = []
): PublicDocument {
  const certificate = certificateBySlug.get(slug)
  if (!certificate)
    return resourceDocument(title, slug, attachments, undefined, sections, details, tables)

  return {
    slug,
    title,
    category: "Certificate Disclosure",
    description: certificate.description,
    details: [
      {
        label: "Document status",
        value:
          attachments.length > 0
            ? "Published copy available on this page."
            : pendingValue,
      },
      ...(details.length > 0 ? details : certificateDetails(slug)),
    ],
    sections:
      sections && sections.length > 0
        ? sections
        : [{ title: "About this certificate", paragraphs: [certificate.description] }],
    tables,
    attachments,
  }
}

export const documents: PublicDocument[] = [
  resourceDocument(
    "Affiliation / Upgradation / Extension Letter",
    documentSlug("Affiliation / Upgradation / Extension Letter")
  ),
  resourceDocument(
    "Society / Trust / Company Registration",
    documentSlug("Society / Trust / Company Registration"),
    [
      {
        label: "Trust Deed",
        href: "/docs/trust_deed.pdf",
        format: "PDF",
      },
    ],
    "Public Disclosure",
    [
      {
        title: "Trust details",
        paragraphs: [
          "Sankat Mochan Group of Institutions Trust is the managing trust of Sankat Mochan Academy. The registration particulars below are published for public reference.",
        ],
      },
    ],
    [
      { label: "Name of Trust", value: "Sankat Mochan Group of Institutions Trust" },
      { label: "Type of Organization", value: "Public Educational Trust" },
      { label: "Date of Establishment / Declaration", value: "16 May 2024" },
      { label: "Date of Registration", value: "17 May 2024" },
      { label: "Registration Number", value: "9 (Book No. 4, Year 2024)" },
      {
        label: "Founder / Settlor",
        value: "Shri Surendra Pratap Singh S/o Late Shyam Bahadur Singh",
      },
      {
        label: "Registered Office Address",
        value:
          "Village Bajhana, Post Bhitipur, Tehsil Jaisinghpur, District Sultanpur, Uttar Pradesh",
      },
      { label: "Area of Operation", value: "Entire India" },
      { label: "Initial Trust Corpus", value: "₹5,000/-" },
    ]
  ),
  resourceDocument(
    "Recognition Certificate under RTE Act",
    documentSlug("Recognition Certificate under RTE Act"),
    [
      {
        label: "Recognition Letter",
        href: "/docs/recognisation_letter.pdf",
        format: "PDF",
      },
    ],
    "Public Disclosure",
    [
      {
        title: "Recognition",
        paragraphs: [
          "Sankat Mochan Academy, Kariya Bajhana, Kurebhar, Sultanpur is permanently recognized by the Office of the District Basic Education Officer, Sultanpur for conducting classes from I to VIII.",
        ],
      },
      {
        title: "Primary Section (Class I–V)",
        paragraphs: [
          "Recognizing Authority: District Basic Education Officer, Sultanpur",
          "School Type: Primary School",
          "Classes Recognized: I to V",
          "Recognition Number: SUL09490561601",
          "Date of Issue: 19 June 2026",
          "Medium of Instruction: English",
          "Recognition Status: Permanent Recognition",
        ],
      },
      {
        title: "Upper Primary Section (Class VI–VIII)",
        paragraphs: [
          "Recognizing Authority: District Basic Education Officer, Sultanpur",
          "School Type: Upper Primary School",
          "Classes Recognized: VI to VIII",
          "Recognition Number: SUL09490561619",
          "Date of Issue: 10 July 2026",
          "Medium of Instruction: English",
          "Recognition Status: Permanent Recognition",
        ],
      },
    ],
    [
      {
        label: "Recognizing Authority",
        value: "Office of the District Basic Education Officer (BSA), Sultanpur, Uttar Pradesh",
      },
      { label: "School Name", value: "Sankat Mochan Academy" },
      {
        label: "School Address",
        value: "Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh",
      },
      { label: "Primary Recognition Number (I–V)", value: "SUL09490561601" },
      { label: "Primary Date of Issue", value: "19 June 2026" },
      { label: "Upper Primary Recognition Number (VI–VIII)", value: "SUL09490561619" },
      { label: "Upper Primary Date of Issue", value: "10 July 2026" },
      { label: "Medium of Instruction", value: "English" },
      { label: "Recognition Status", value: "Permanent Recognition" },
    ]
  ),
  certificateDocument(
    "Building Safety Certificate",
    "building-safety",
    [
      {
        label: "Building Safety Certificate",
        href: "/docs/building_certificate.pdf",
        format: "PDF",
      },
    ],
    [
      {
        title: "Building Safety Certificate",
        paragraphs: [
          "The school building of Sankat Mochan Academy, Kariya Bajhana, Kurebhar, Sultanpur (U.P.) has been inspected and certified as structurally safe by the Public Works Department (PWD), Sultanpur.",
        ],
      },
      {
        title: "Building Details",
        paragraphs: [
          "Number of Blocks: 1",
          "Floors: Ground + 3",
          "Total Built-up Area: 3466 Sq. Metres",
          "Total Classrooms: 16",
        ],
      },
      {
        title: "Safety Certification",
        paragraphs: [
          "Inspection Authority: Public Works Department (PWD), Sultanpur",
          "Inspection Date: 04 May 2026",
          "Certificate Issue Date: 08 May 2026",
          "Validity: 5 Years",
        ],
      },
    ],
    [
      {
        label: "Issuing Authority",
        value:
          "Public Works Department (PWD), Sultanpur, Uttar Pradesh — Executive Engineer, PWD Sultanpur (Authorized Building Safety Certifying Authority)",
      },
      { label: "School Name", value: "Sankat Mochan Academy" },
      {
        label: "School Address",
        value: "Village Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh",
      },
      { label: "Building Type", value: "School Building" },
      { label: "Number of Building Blocks", value: "1" },
      { label: "Number of Floors", value: "G + 3" },
      { label: "Number of Classrooms", value: "16" },
      { label: "Built-up Area", value: "3466 Sq. Metres (as certified by the Executive Engineer)" },
      { label: "Building Safety Status", value: "Building declared safe for school occupancy" },
      { label: "Inspection Conducted By", value: "Public Works Department (PWD)" },
      { label: "Inspection Date", value: "04 May 2026" },
      { label: "Certificate Issue Date", value: "08 May 2026" },
      { label: "Validity", value: "5 Years" },
      {
        label: "Total Built-up Area Certificate",
        value:
          "Certified by Executive Engineer, PWD Sultanpur; physically measured: 3466 Sq. Metres, G + 3 floors, 1 block, 16 classrooms.",
      },
    ]
  ),
  certificateDocument(
    "Fire Safety Certificate",
    "fire-safety",
    [
      {
        label: "Fire Safety Certificate",
        href: "/docs/fire_safety.pdf",
        format: "PDF",
      },
    ],
    [
      {
        title: "Fire Safety Certificate",
        paragraphs: [
          "Sankat Mochan Academy, Kariya Bajhana, Pidhi to Kurebhar Road, Tehsil Jaisinghpur, District Sultanpur, Uttar Pradesh, has been granted a Fire Safety Certificate (Fire NOC) by the Chief Fire Officer, Sultanpur, Uttar Pradesh Fire & Emergency Services.",
        ],
      },
      {
        title: "Fire Safety Details",
        paragraphs: [
          "Certificate Number: UPFS/2026/199349/SLP/SULTANPUR/1331/CFO",
          "Date of Issue: 23 May 2026",
          "Validity: 23 May 2026 to 22 May 2031",
          "Occupancy Type: Educational Institution",
          "Number of Floors: 4",
          "Building Height: 11.85 metres",
          "Plot Area: 8303.66 sq. metres",
          "Built-up Area: 3466.26 sq. metres",
        ],
      },
    ],
    [
      {
        label: "Issuing Authority",
        value: "Uttar Pradesh Fire & Emergency Services — Chief Fire Officer (CFO), Sultanpur",
      },
      { label: "School Name", value: "Sankat Mochan Academy" },
      {
        label: "School Address",
        value: "Kariya Bajhana, Pidhi to Kurebhar Road, Sultanpur, Tehsil Jaisinghpur, Uttar Pradesh",
      },
      { label: "Occupancy Category", value: "Educational Institution" },
      { label: "Number of Floors", value: "4" },
      { label: "Basement", value: "Nil" },
      { label: "Building Height", value: "11.85 Metres" },
      { label: "Plot Area", value: "8303.66 Sq. Metres" },
      { label: "Covered / Built-up Area", value: "3466.26 Sq. Metres" },
      { label: "Certificate Type", value: "Fire Safety Certificate / Fire NOC (Completion)" },
      {
        label: "Certificate Number",
        value: "UPFS/2026/199349/SLP/SULTANPUR/1331/CFO",
      },
      { label: "Date of Application", value: "18 May 2026" },
      { label: "Date of Issue", value: "23 May 2026" },
      { label: "Validity", value: "5 Years (23 May 2026 – 22 May 2031)" },
    ]
  ),
  resourceDocument(
    "DEO Certificate / School Self-Certification",
    documentSlug("DEO Certificate / School Self-Certification"),
    [
      {
        label: "Self Certification",
        href: "/docs/self_certification.pdf",
        format: "PDF",
      },
      {
        label: "Principal Resignation Letter (Archana Srivastava)",
        href: "/docs/resignation-principal.pdf",
        format: "PDF",
      },
      {
        label: "Principal Appointment Letter (Jyoti Singh)",
        href: "/docs/principal-appointment-letter.pdf",
        format: "PDF",
      },
    ],
    "Public Disclosure",
    [
      {
        title: "Self-Certification Proforma",
        paragraphs: [
          "Application Category: Fresh Affiliation up to Senior Secondary Level.",
          "School Authorities (as per self-certification): Principal — Archana Srivastava; Manager / Signing Authority — Rahul Kumar.",
        ],
      },
      {
        title: "Principal Update",
        paragraphs: [
          "Archana Srivastava resigned from the post of Principal on 15 March 2026. The resignation letter is attached.",
          "Jyoti Singh joined as Principal. The appointment letter is attached.",
        ],
      },
    ],
    [
      { label: "Application Category", value: "Fresh Affiliation up to Senior Secondary Level" },
      { label: "Current Principal", value: "Jyoti Singh" },
      { label: "Former Principal (as per self-certification)", value: "Archana Srivastava" },
      { label: "Resignation Date (Former Principal)", value: "15 March 2026" },
      { label: "Manager / Signing Authority", value: "Rahul Kumar" },
      { label: "Trust Registration Number", value: "202400916002891" },
      { label: "Registration Authority", value: "Sub Registrar, Jaisinghpur, Sultanpur" },
      {
        label: "Recognition Authority",
        value: "Office of the District Basic Education Officer, Sultanpur",
      },
      {
        label: "Recognition Numbers",
        value: "SUL09490561601, SUL09490561619",
      },
      { label: "Recognition Status", value: "Permanent Recognition" },
      { label: "Fire Safety Certificate Number", value: "UPFS/2026/199349/SLP/SULT" },
      { label: "Fire Safety Issuing Authority", value: "Chief Fire Officer, Sultanpur" },
      { label: "Fire Safety Expiry Date", value: "22 May 2031" },
      { label: "Building Safety Certificate No.", value: "29" },
      { label: "Building Safety Issuing Authority", value: "Assistant Engineer, PWD" },
      { label: "Building Safety Validity / Expiry", value: "03 May 2031" },
      { label: "Land Certificate No.", value: "219" },
      { label: "Land Certificate Issuing Authority", value: "Tehsildar" },
      {
        label: "Land Ownership",
        value: "Land certificate is in the name of the School/Society/Trust/Company",
      },
      { label: "Water & Sanitation Certificate No.", value: "11" },
      { label: "Water & Sanitation Issuing Authority", value: "PHED" },
      { label: "Water & Sanitation Date of Issue", value: "24 April 2026" },
    ]
  ),
  certificateDocument(
    "Water, Health and Sanitation Certificate",
    "water-sanitation",
    [
      {
        label: "Water, Health and Sanitation Certificate",
        href: "/docs/water.pdf",
        format: "PDF",
      },
    ],
    [
      {
        title: "Safe Drinking Water & Sanitary Condition Certificate",
        paragraphs: [
          "Sankat Mochan Academy, Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh, has been certified by U.P. Jal Nigam (Rural), Sultanpur as having safe drinking water facilities and hygienic sanitation arrangements for students and staff.",
        ],
      },
      {
        title: "Water Analysis Report",
        paragraphs: [
          "Laboratory: District Level Water Analysis Laboratory, Office of the Executive Engineer, Khand Karyalaya, U.P. Jal Nigam (Rural), Sultanpur.",
          "Report Number: UPJN/SL/NOV/08/06 | Report Date: 10 November 2026 | Water Source: Tube Well (Submersible) | Sample Quantity: 1000 mL | Sampling Date: 06 November 2026 | Analysis Period: 08 November 2026.",
        ],
      },
      {
        title: "Water Quality Summary",
        paragraphs: [
          "The laboratory report indicates that the tested drinking water meets the prescribed standards for the analysed parameters. pH: 7.24; Turbidity: 0.00 NTU; TDS: 270 mg/L; Chloride: 24 mg/L; Total Alkalinity: 256 mg/L; Total Hardness: 238 mg/L; Sulphate: 5.64 mg/L; Fluoride: 0.44 mg/L; Iron: 0.08 mg/L; Nitrate: 3.56 mg/L.",
        ],
      },
    ],
    [
      {
        label: "Issuing Authority",
        value: "U.P. Jal Nigam (Rural), Sultanpur — Division Office, U.P. Jal Nigam (Rural), Sultanpur",
      },
      { label: "School Name", value: "Sankat Mochan Academy" },
      {
        label: "School Address",
        value: "Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh",
      },
      { label: "Certificate Number", value: "UPJN/AYO/Feb/24/06" },
      { label: "Date of Certificate", value: "10 November 2026" },
      { label: "Inspection Date", value: "08 November 2026" },
      { label: "Inspection Officer", value: "Mr. Alok Kumar (Chemist)" },
      {
        label: "Issued By",
        value: "Assistant Engineer, U.P. Jal Nigam (Rural), Sultanpur",
      },
      { label: "Validity", value: "1 Year" },
      {
        label: "Certification Scope",
        value:
          "Safe drinking water facilities for students and staff, hygienic sanitation facilities, and compliance with prescribed Central/State Government norms.",
      },
      { label: "Water Analysis Report Number", value: "UPJN/SL/NOV/08/06" },
      { label: "Water Source", value: "Tube Well (Submersible)" },
    ]
  ),
  certificateDocument(
    "Land Certificate",
    "land",
    [
      {
        label: "Land Certificate",
        href: "/docs/land_certificate.pdf",
        format: "PDF",
      },
    ],
    [
      {
        title: "Land Certificate",
        paragraphs: [
          "The land on which Sankat Mochan Academy, Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh, is situated has been certified under Appendix X (Land Certificate) by the competent revenue authority.",
        ],
      },
      {
        title: "Land Details",
        paragraphs: [
          "Total Land Area: 8304 Square Metres",
          "Nature of Land: Single Contiguous Plot",
          "Managing Trust: Sankat Mochan Group of Institutions Trust",
          "Lease Period: 29 Years 11 Months",
          "Lease Validity: 10 December 2024 to 10 November 2054",
          "Plot/Khasra Numbers: 1509, 1510, 1515, 1520, 1515G, 1514",
        ],
      },
      {
        title: "Land Boundaries",
        paragraphs: [
          "North: Chak Ramganesh | East: Chak Ramganesh | West: Aruna Singh | South: Manjulata Singh",
        ],
      },
    ],
    [
      {
        label: "Issuing Authority",
        value: "Tehsildar, Jaisinghpur, District Sultanpur, Uttar Pradesh (Appendix X – Land Certificate)",
      },
      { label: "School Name", value: "Sankat Mochan Academy" },
      { label: "Managing Trust", value: "Sankat Mochan Group of Institutions Trust" },
      {
        label: "School Address",
        value: "Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh",
      },
      { label: "Total Land Area", value: "8304 Square Metres" },
      { label: "Land Owners", value: "Aruna Singh, Manju Lata Singh, Virendra Bahadur Singh" },
      { label: "Mode of Ownership", value: "Sale Deed" },
      { label: "Lessee", value: "Sankat Mochan Academy" },
      {
        label: "Lessor",
        value: "Land Owners (through Sankat Mochan Group of Institutions Trust arrangement)",
      },
      { label: "Lease Period", value: "29 Years 11 Months" },
      { label: "Lease Validity", value: "10 December 2024 to 10 November 2054" },
      { label: "Plot / Khasra Numbers", value: "1509, 1510, 1515, 1520, 1515G, 1514" },
      { label: "Village", value: "Kariya Bajhana" },
      { label: "Block / Tehsil", value: "Kurebhar / Jaisinghpur" },
      { label: "District", value: "Sultanpur" },
      { label: "State", value: "Uttar Pradesh" },
      { label: "North Boundary", value: "Chak Ramganesh" },
      { label: "East Boundary", value: "Chak Ramganesh" },
      { label: "West Boundary", value: "Aruna Singh" },
      { label: "South Boundary", value: "Manjulata Singh" },
    ]
  ),
  resourceDocument(
    "Infrastructure Details",
    documentSlug("Infrastructure Details"),
    [
      {
        label: "Infrastructure Details",
        href: "/docs/infrastructure-details.pdf",
        format: "PDF",
      },
    ],
    "Public Disclosure",
    [
      {
        title: "Toilet Facilities",
        paragraphs: [
          "Boys Toilets: 6",
          "Girls Toilets: 5",
          "Staff Toilets: 2",
          "Boys Urinals: 5",
          "Girls Urinals: 4",
          "Staff Urinals: 2",
        ],
      },
      {
        title: "Tubewell",
        paragraphs: ["Boys: 3", "Girls: 3", "Staff: 2"],
      },
      {
        title: "CWSN Toilets",
        paragraphs: ["Boys: 5", "Girls: 4"],
      },
    ],
    [
      { label: "Boys Toilets", value: "6" },
      { label: "Girls Toilets", value: "5" },
      { label: "Staff Toilets", value: "2" },
      { label: "Boys Urinals", value: "5" },
      { label: "Girls Urinals", value: "4" },
      { label: "Staff Urinals", value: "2" },
      { label: "Tubewell (Boys / Girls / Staff)", value: "3 / 3 / 2" },
      { label: "CWSN Toilets (Boys / Girls)", value: "5 / 4" },
    ],
    infrastructureTables
  ),
  resourceDocument(
    "Staff Statement",
    documentSlug("Staff Statement"),
    [
      {
        label: "Staff Statement",
        href: "/docs/staff-statement.pdf",
        format: "PDF",
      },
    ],
    "Public Disclosure",
    [
      {
        title: "Staff Details",
        paragraphs: [
          "(Each teacher has corresponding qualification, designation, teaching experience, appointment date, classes assigned and salary as per the Staff Statement document.)",
        ],
      },
    ],
    [],
    [staffTable]
  ),
  resourceDocument(
    "School Managing Committee",
    documentSlug("School Managing Committee"),
    [
      {
        label: "School Management Committee",
        href: "/docs/smc.pdf",
        format: "PDF",
      },
    ],
    "Public Disclosure",
    undefined,
    [
      { label: "President", value: "Aruna Singh" },
      { label: "Manager", value: "Rahul Kumar Maurya" },
      { label: "Principal / Member Secretary", value: "Jyoti Singh" },
      { label: "Member", value: "Shrimati Kalpana Singh" },
      { label: "Parent Member", value: "Bina Yadav\nPriti Pandey" },
      { label: "Teacher Representative", value: "Anjali Yadav\nAkash Singh" },
      {
        label: "Nominated Member",
        value:
          "Shri Rajeshwari Shukla\nManoj Kumar Pandey\nDr. Ajay Prakash Yadav",
      },
    ],
    [schoolManagingCommitteeTable]
  ),
  resourceDocument(
    "Parents Teachers Association",
    documentSlug("Parents Teachers Association"),
    [
      {
        label: "Parents Teachers Association",
        href: "/docs/pta.pdf",
        format: "PDF",
      },
    ],
    "Public Disclosure",
    ptaSections,
    ptaDetails
  ),
  resourceDocument(
    "POCSO Committee",
    documentSlug("POCSO Committee"),
    [
      {
        label: "POCSO Committee",
        href: "/docs/pocso.pdf",
        format: "PDF",
      },
    ],
    "Public Disclosure",
    pocsoSections,
    pocsoDetails
  ),
  resourceDocument(
    "Transfer Certificate Format",
    documentSlug("Transfer Certificate Format"),
    [
      {
        label: "Transfer Certificate Format",
        href: "/docs/tc-format.pdf",
        format: "PDF",
      },
    ],
    "Public Disclosure",
    [
      {
        title: "Transfer Certificate",
        paragraphs: [
          "The official Transfer Certificate format uploaded by the school should be used exactly as provided for downloadable records.",
        ],
      },
    ]
  ),
  resourceDocument(
    "CBSE Circular 04/2025 (NOC Clarification)",
    documentSlug("CBSE Circular 04/2025 (NOC Clarification)"),
    [
      {
        label: "CBSE Circular 04/2025 - NOC Clarification",
        href: "/docs/noc.pdf",
        format: "PDF",
      },
    ],
    "CBSE Circular",
    [
      {
        title: "About this circular",
        paragraphs: [
          "This CBSE circular clarifies the position regarding No Objection Certificate (NOC) requirements for affiliation in certain cases/states, as issued by CBSE.",
          "Official source: https://saras.cbse.gov.in/saras/Circulars/Circular04_2025638757507350885363.pdf",
        ],
      },
    ]
  ),
  resourceDocument(
    "Fee Structure",
    documentSlug("Fee Structure"),
    [
      {
        label: "Fee Structure",
        href: "/docs/fee-structure.pdf",
        format: "PDF",
      },
    ],
    "Academics",
    undefined,
    [{ label: "Session", value: "2025-26" }],
    [feeStructureTable]
  ),
  resourceDocument(
    "Annual Academic Calendar",
    documentSlug("Annual Academic Calendar"),
    [
      {
        label: "Annual Academic Calendar",
        href: "/docs/academic_calender.pdf",
        format: "PDF",
      },
    ],
    "Academics",
    academicCalendarSections,
    [{ label: "Academic Session", value: "2026–27" }]
  ),
  resourceDocument(
    "Holiday List",
    documentSlug("Holiday List"),
    [
      {
        label: "Holiday List",
        href: "/docs/holiday-list.pdf",
        format: "PDF",
      },
    ],
    "Academics",
    [
      {
        title: "Holiday List",
        paragraphs: [
          "Government holiday list applicable for the academic session 2026 as per Uttar Pradesh Madhyamik Shiksha Parishad notification. Include the complete holiday calendar exactly as issued in the uploaded government notification.",
        ],
      },
    ]
  ),
]

export function getDocumentBySlug(slug: string) {
  return documents.find((document) => document.slug === slug)
}

export function linkDocuments<
  T extends { title: string; href?: string; status?: "available" | "pending" },
>(items: T[]): T[] {
  return items.map((item) => {
    const slug = documentSlugByTitle[item.title]
    if (!slug) return item
    const doc = getDocumentBySlug(slug)
    const hasAttachments = (doc?.attachments.length ?? 0) > 0
    return {
      ...item,
      href: item.href ?? `/documents/${slug}`,
      status: hasAttachments ? "available" : item.status,
    }
  })
}