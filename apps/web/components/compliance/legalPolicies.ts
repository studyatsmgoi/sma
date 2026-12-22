import type { DisclosureResource } from "./compliance"
import type { PolicySection } from "./ComplianceShell"

export type LegalPolicyDefinition = {
  slug: string
  title: string
  description: string
  sections: PolicySection[]
  references: string[]
  relatedPolicySlugs: string[]
}

const policyDefinitions: LegalPolicyDefinition[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description:
      "How SANKAT MOCHAN ACADEMY handles personal information shared through its website and school communication channels.",
    sections: [
      {
        title: "Purpose, scope and privacy standard",
        paragraphs: [
          "SANKAT MOCHAN ACADEMY handles personal information with care because families, students and staff must be able to communicate with the school without unnecessary exposure of private details. This policy applies to information received through the Academy website, admissions enquiries, school forms and other official communication channels managed by the Academy.",
          "The policy covers information about prospective and enrolled students, parents or guardians, employees, applicants, vendors and visitors. A separate statutory process may apply where information is required by a competent authority, a court order or an immediate child-safety response; such disclosure is limited to the lawful purpose.",
        ],
      },
      {
        title: "Information collected and why it is used",
        paragraphs: [
          "The Academy collects information that a person chooses to provide, such as a name, contact details, class of interest, message, application material or information needed to administer school services. Technical logs may record device, browser, access time and network information to maintain website security, diagnose faults and understand service availability.",
          "Information is used for the purpose for which it was requested, including responding to an enquiry, considering an application, communicating school arrangements, maintaining required records and protecting people or systems. Staff should not collect a detail merely because a form can ask for it; each field must serve a defined administrative, educational, safety or legal purpose.",
        ],
        bulletItems: [
          "Request only information reasonably needed for the stated school activity.",
          "Keep enquiry, admission, employment and safeguarding records within their proper access groups.",
          "Do not reuse contact details for unrelated publicity without an appropriate basis.",
        ],
      },
      {
        title: "Children's information and responsible sharing",
        paragraphs: [
          "Information about a child is handled with particular care. School personnel should use official parent or guardian channels for routine communication, avoid discussing a child's circumstances in public areas, and share information with colleagues only when their role requires it to teach, support, safeguard or administer the student.",
          "Information may be shared with a service provider supporting an authorised school function, or with a public authority where the law requires or permits it. The Academy should use written safeguards with service providers, limit the information disclosed, and avoid sending sensitive student details through personal accounts or unapproved messaging groups.",
        ],
      },
      {
        title: "Security, access and incident response",
        paragraphs: [
          "The Academy uses proportionate administrative and technical safeguards, including controlled account access, staff confidentiality expectations and secure handling of physical files. Access permissions should be reviewed when a person's role changes or ends. Paper records should not be left in reception areas, classrooms or vehicles where unauthorised people can read them.",
          "A suspected loss, misdirection or unauthorised disclosure must be reported promptly to the Principal or the staff member designated to coordinate privacy matters. The Academy will assess what information was involved, take steps to contain further access, preserve relevant records and make any notices or reports required by applicable law. Staff must not conceal an incident or make unsupported assurances to affected families.",
        ],
      },
      {
        title: "Retention, requests and correction",
        paragraphs: [
          "Information is retained for the period needed for its stated purpose, the Academy's legitimate recordkeeping responsibilities and any applicable legal retention requirement. The school should approve a retention schedule for each record class and securely dispose of information when continued storage is no longer justified; this policy does not create an arbitrary fixed retention period.",
          "A person may contact the school office to ask how information submitted through an official channel is being handled or to request correction of an inaccurate detail. The Academy will verify the requester's authority, consider the request under applicable law and explain any lawful reason a record must be retained or cannot be changed.",
        ],
      },
      {
        title: "Responsibilities and limits",
        paragraphs: [
          "The Principal and school management are responsible for approving privacy procedures and assigning staff access according to role. Every employee, contractor and service provider who handles school information must follow the approved procedure, protect credentials and report a suspected privacy incident without delay.",
          "This policy describes the Academy's handling standard; it is not a promise that every communication channel is risk-free, nor does it replace a statutory notice or consent where one is required. Families should use official contact details published by the school and avoid sending sensitive records through public or personal social-media accounts.",
        ],
      },
      {
        title: "Monitoring and review",
        paragraphs: [
          "The Academy will review data collection forms, access permissions, service-provider arrangements and record disposal practices periodically and whenever a significant system or legal requirement changes. A review should identify whether information remains necessary, whether users can understand why it is requested and whether safeguards are working in everyday school operations.",
          "Questions or concerns may be directed to the school office using the contact details published on the Academy website. A privacy concern involving a child's safety must also be handled under the Child Protection and POCSO procedures; the privacy route must never delay a report required by law.",
        ],
      },
    ],
    references: [
      "Digital Personal Data Protection Act, 2023, to the extent its provisions and rules are in force and applicable.",
      "Information Technology Act, 2000 and applicable rules concerning information security and online services.",
      "Applicable child-protection, education and recordkeeping requirements.",
    ],
    relatedPolicySlugs: [
      "it-acceptable-use-policy",
      "cctv-privacy-policy",
      "child-protection-policy",
      "terms-and-conditions",
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    description:
      "Terms for using the SANKAT MOCHAN ACADEMY website and relying on its public information.",
    sections: [
      {
        title: "Purpose and permitted use",
        paragraphs: [
          "The Academy website provides public information about the school, its policies, admissions and ways to contact the school office. Visitors may use the site for lawful personal and educational purposes. Access to a page does not create an admission offer, employment relationship, professional advice or other contract unless the Academy confirms that arrangement through an authorised written communication.",
          "Users must not interfere with the website, probe systems without permission, submit deceptive forms, upload harmful material or use the site to threaten, harass or expose another person's private information. Suspected misuse may be restricted and referred to the appropriate authority where warranted.",
        ],
      },
      {
        title: "Accuracy, status and school decisions",
        paragraphs: [
          "The Academy takes reasonable care to keep public material useful and current, but schedules, contact details, admission availability and procedures can change. A visitor should confirm time-sensitive information with the school office before making a decision. Where a signed notice, prospectus or applicable authority direction differs from a general website summary, the controlling approved document or direction will be identified and followed.",
          "SANKAT MOCHAN ACADEMY is applying for CBSE affiliation. The presence of policies, disclosures or references to CBSE requirements on this website must not be read as a representation that affiliation has been granted. Any change in status will be published only after it has been formally confirmed.",
        ],
      },
      {
        title: "Forms, communications and acceptable submissions",
        paragraphs: [
          "A person submitting an enquiry or application should provide information that is accurate to the best of their knowledge and should have authority to share information about a child. The sender is responsible for using the official channel shown on the relevant page and for keeping a copy of any confirmation received.",
          "Website forms are not an emergency reporting service and may not be monitored continuously. A person facing an immediate safety or medical emergency should use the appropriate emergency service and then notify the school through its published office channel. A safeguarding disclosure should follow the designated child-protection procedure rather than being posted publicly.",
        ],
      },
      {
        title: "Copyright, identity and external services",
        paragraphs: [
          "Original text, graphics, school marks and photographs published by the Academy remain subject to the applicable rights of the Academy or their respective rights holders. Reuse must not imply endorsement, misstate the source or expose a student's image or work contrary to the applicable permission and privacy requirements.",
          "The site may link to government portals, maps, social platforms or other third-party services for convenience. Those services operate under their own terms and privacy practices; the Academy does not control their availability or content. A link is not a blanket endorsement, and users should verify the authenticity of a third-party page before sharing personal information.",
        ],
      },
      {
        title: "Accessibility, availability and security",
        paragraphs: [
          "The Academy aims to make public information usable across common devices and to correct material barriers when they are identified. If a visitor cannot access a document or page, they may request an accessible copy from the school office. Temporary interruptions may occur for maintenance, security response or circumstances outside the Academy's reasonable control.",
          "Users must not attempt to bypass access controls, disrupt service or introduce code or files that could affect another user. The Academy may retain proportionate technical logs to investigate service abuse, protect accounts and maintain system reliability, subject to its privacy policy and applicable law.",
        ],
      },
      {
        title: "Concerns, updates and applicable law",
        paragraphs: [
          "Questions about the website or these terms may be raised through the Academy's grievance channel. The school will review a concern through the appropriate administrative level; matters involving child safety, personal information or workplace conduct must also be routed through the relevant specialist policy and cannot be resolved solely as a website complaint.",
          "The Academy may revise these terms when its website, public communication practices or applicable requirements change. The latest published version applies to subsequent use. These terms are read subject to applicable Indian law and do not limit any right that cannot lawfully be restricted.",
        ],
      },
      {
        title: "Institutional accountability",
        paragraphs: [
          "The Principal or a management-designated administrator is responsible for reviewing the public website and arranging corrections to inaccurate or outdated material. Staff who publish content must use approved accounts, protect student information and refer policy or affiliation claims for review before publication.",
          "The Academy will review this page alongside its Privacy, Grievance Redressal and IT Acceptable Use policies. A website user may raise a concern with the school office, but must not use a public comment or social-media post to disclose another person's confidential information.",
        ],
      },
    ],
    references: [
      "Information Technology Act, 2000 and applicable rules for online communications.",
      "Digital Personal Data Protection Act, 2023, to the extent applicable and in force.",
      "Applicable consumer, intellectual-property and education requirements.",
    ],
    relatedPolicySlugs: [
      "privacy-policy",
      "grievance-redressal-policy",
      "it-acceptable-use-policy",
    ],
  },
  {
    slug: "admission-policy",
    title: "Admission Policy",
    description:
      "Admission principles, application review, communication and enrolment records at SANKAT MOCHAN ACADEMY.",
    sections: [
      {
        title: "Purpose, access and published information",
        paragraphs: [
          "This policy establishes a consistent route from a family's first enquiry to a recorded admission decision. The school publishes current class availability, eligibility information, application steps and the documents required for the relevant academic year through its authorised channels. A general enquiry is not an offer of a place and does not reserve a seat.",
          "Admissions are administered without arbitrary discrimination and in accordance with the education laws and directions applicable to the child's age, class and category. Where a legal admission obligation applies, it takes precedence over a general school procedure. Management must review eligibility and selection practices before each admission cycle rather than rely on an outdated notice.",
        ],
      },
      {
        title: "Application and document verification",
        paragraphs: [
          "A parent or lawful guardian submits the current application form and the documents specifically requested for the class. The office checks that the file is legible and complete, records any missing item and explains a reasonable route to provide it. Staff should not retain original certificates unless a documented legal or administrative need requires temporary custody and a receipt is issued.",
          "Identity, date-of-birth, previous-school and other submitted records are verified proportionately and respectfully. If information appears inconsistent, the family is invited to clarify it before a decision is made. Suspected fraud is referred to the authorised school administrator; it is not used as a reason to disclose a child's information to other families.",
        ],
      },
      {
        title: "Eligibility, assessment and fair treatment",
        paragraphs: [
          "Age, prior learning, transfer status and class placement are considered only against the published criteria and applicable law. Any interaction or assessment used to understand a learner's needs must be age-appropriate, relevant to placement and applied consistently. It must not become an unlawful screening or a barrier to a child's statutory entitlement.",
          "A disability, language background, health condition or need for reasonable accommodation should prompt a discussion about support and access, not an automatic refusal. If the Academy cannot immediately provide an adjustment, the Principal should record the concern, consult the family and consider practical alternatives before reaching a decision.",
        ],
      },
      {
        title: "Decision, waiting list and communication",
        paragraphs: [
          "The school communicates an offer, wait-list position or reasoned decision through an authorised channel and records the date and person responsible. Families should receive a clear response on the next step, the deadline for acceptance and the documents still required. A wait-list entry is not a guarantee of later admission, and its order must follow the criteria disclosed for that cycle.",
          "Where a family believes an application was handled inconsistently, it may request a review from the Principal or the designated senior administrator. The reviewer should check the published criteria and application record and respond without compromising another child's privacy. Any statutory appeal or complaint route remains available regardless of this internal review.",
        ],
      },
      {
        title: "Admission confirmation, fees and transfer records",
        paragraphs: [
          "Admission is confirmed only when the authorised office issues written confirmation and records the student's class, start date and relevant school details. Fee demands, due dates and refund or adjustment terms must be disclosed separately under the approved Fee Policy; a family should not be asked to rely on an oral estimate as the final schedule.",
          "The Academy maintains admission and transfer records securely and provides a certificate or school record when required by applicable rules. Staff should explain any lawful document requirement in plain language and avoid collecting unrelated family, financial or medical details.",
        ],
      },
      {
        title: "Responsibilities and exceptions",
        paragraphs: [
          "The admissions office receives and checks applications, the Principal supervises class placement and exceptions, and management approves the published annual procedure. Parents or guardians are responsible for truthful information and prompt notice of a change that affects student safety or communication. Teachers should not promise a place or alter a decision outside their authority.",
          "A late, incomplete or exceptional application is reviewed on its facts under the applicable rules and available capacity. An exception must be documented with the reason and approving authority; it must not be used to circumvent a statutory entitlement or create an undisclosed preference.",
        ],
      },
      {
        title: "Records, review and family support",
        paragraphs: [
          "Admission registers, decision records and submitted documents are accessible only to staff who need them for enrolment, class placement, statutory reporting or student support. Information about an unsuccessful applicant is retained and disposed of under the approved record schedule and privacy requirements.",
          "The Academy reviews admission complaints, processing delays and recurring documentation barriers after each cycle. Findings inform clearer forms and guidance for the next year. A family seeking help may approach the school office; an inclusion concern, personal-data request or fee dispute should also be considered under the corresponding policy.",
        ],
      },
    ],
    references: [
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable to the child and admission category.",
      "CBSE Affiliation Bye-Laws and current CBSE directions, as applicable to the Academy's affiliation process.",
      "National Education Policy 2020 and applicable state education and recognition requirements.",
    ],
    relatedPolicySlugs: [
      "fee-policy",
      "inclusive-education-policy",
      "student-attendance-policy",
      "grievance-redressal-policy",
    ],
  },
  {
    slug: "fee-policy",
    title: "Fee Policy",
    description:
      "Transparent communication, payment records and review of school fees and related charges.",
    sections: [
      {
        title: "Purpose and approved fee information",
        paragraphs: [
          "The Academy communicates fees so families can understand what is payable, when it is due and which school service or academic period the payment covers. Management approves the schedule for each academic year and publishes it through the prospectus, written notice or another official channel before families are asked to make a decision based on it.",
          "No employee may create an unofficial charge, collect cash without authority or promise a concession outside the approved process. If a fee item or due date changes, the school issues a dated clarification and preserves the earlier notice for audit and family queries.",
        ],
      },
      {
        title: "Payment, receipt and reconciliation",
        paragraphs: [
          "Families use the payment method and account identified by the Academy. A receipt should identify the student, the amount received, the date and the fee head or period to which it is credited. Staff who receive a payment are responsible for prompt entry in the school's authorised ledger and for escalating a discrepancy rather than making an undocumented adjustment.",
          "The office reconciles receipts against the fee register at regular intervals and restricts access to financial records to staff with assigned duties. A family should keep its receipt and contact the office if a payment is not reflected or is credited to the wrong student or period.",
        ],
      },
      {
        title: "Concessions, hardship and statutory safeguards",
        paragraphs: [
          "A parent facing temporary hardship may submit a confidential request through the school office. The authorised reviewer considers the circumstances, any applicable statutory entitlement, the published concession criteria and the school's approved capacity. A request is assessed individually; families should receive a written outcome without unnecessary disclosure of financial details to teaching staff or other parents.",
          "The Academy will not use this policy to demand a payment prohibited by law or to deny a statutory education right. Management must confirm local fee regulation requirements and any conditions attached to a concession before publishing an annual schedule. No unapproved fee ceiling, waiver or entitlement is implied by this general policy.",
        ],
      },
      {
        title: "Late payment, reminders and continuity of learning",
        paragraphs: [
          "Where an account remains outstanding, the office sends a clear reminder to the parent or guardian using the contact details on record and gives a route to discuss a disputed amount or seek assistance. Reminders must be factual, discreet and directed to the responsible adult; students must not be publicly identified or embarrassed over a family account.",
          "Any action affecting attendance, access to learning or continuation of enrolment must be reviewed by the Principal against applicable law, the school's approved terms and the individual circumstances. The Academy should not treat an internal reminder as authority for a measure that the law or a competent authority prohibits.",
        ],
      },
      {
        title: "Refunds, withdrawal and adjustments",
        paragraphs: [
          "A withdrawal, duplicate payment or request for adjustment is submitted in writing to the office with the relevant receipt and student details. The school checks the approved fee terms, services already provided, any applicable law and the date the request was received before calculating an amount due or refundable.",
          "The office provides a written calculation and records the approving authority and payment date. A disputed calculation may be raised with the Principal or through the Grievance Redressal Policy. No fixed non-refundable rule is created here where a different statutory or published term applies.",
        ],
      },
      {
        title: "Roles, confidentiality and complaint handling",
        paragraphs: [
          "Management approves the fee schedule and concession rules; the accounts office issues receipts, maintains the ledger and answers account queries; the Principal oversees exceptions and disputes. Staff members must not share a student's account details in classrooms, parent groups or public notices.",
          "A family may raise a fee concern through the school office and request review by an authorised person who was not responsible for the original calculation where practicable. The reviewer records the facts, response and any correction, while keeping unrelated family financial information confidential.",
        ],
      },
      {
        title: "Audit, review and public communication",
        paragraphs: [
          "The Academy periodically checks that the published schedule matches receipts and ledger entries, that concessions follow approved criteria and that families receive consistent explanations. Management reviews the policy before each annual fee cycle and when a state direction or other applicable requirement changes.",
          "Questions about admission-related charges should be considered with the Admission Policy; inclusion-related support must not be treated as an informal surcharge. A fee complaint does not prevent a family from using any remedy available under applicable law.",
        ],
      },
    ],
    references: [
      "CBSE Affiliation Bye-Laws, where applicable to fees and school administration.",
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable.",
      "Current state and competent-authority directions governing school fees and refunds.",
    ],
    relatedPolicySlugs: [
      "admission-policy",
      "grievance-redressal-policy",
      "inclusive-education-policy",
      "terms-and-conditions",
    ],
  },
  {
    slug: "student-attendance-policy",
    title: "Student Attendance Policy",
    description:
      "Attendance recording, absence communication and support for students returning to learning.",
    sections: [
      {
        title: "Purpose and attendance records",
        paragraphs: [
          "Regular attendance supports continuity of instruction, peer participation and early recognition when a student may need help. The Academy keeps an accurate class register for each school day and records late arrival, authorised absence and early departure in the manner approved for the school.",
          "Attendance information is an official student record. Staff enter it promptly, correct errors through a traceable process and do not alter a register merely to improve a class percentage. Parents or guardians should notify the school of an absence and provide an expected return date when known.",
        ],
      },
      {
        title: "Arrival, collection and daily communication",
        paragraphs: [
          "Students are expected to follow the published school timings and report to the designated area on arrival. The office records late arrival or early collection and confirms that a student is released only to an authorised adult under the school's collection procedure. A transport delay or other event affecting safe arrival is handled through the relevant transport and emergency procedures.",
          "The school communicates an unexplained absence to the parent or guardian using the contact details on record, particularly where a student normally travels independently or by school transport. The purpose is to confirm the student's welfare, not to accuse a family or expose attendance information to other parents.",
        ],
      },
      {
        title: "Leave, illness and exceptional circumstances",
        paragraphs: [
          "A parent or guardian may request leave through the channel designated by the class teacher or office. The request should state the dates and a concise reason; detailed medical information should be shared only when it is necessary to support the student or meet a lawful requirement. The school may ask for clarification when an absence affects a formal assessment or safety plan.",
          "Illness, disability, bereavement, family emergency, transport disruption or other exceptional circumstances are considered individually. A student's return plan may include catch-up material, a phased return or a reasonable adjustment. Attendance rules must not be applied in a way that defeats a statutory entitlement or discriminates against a child needing accommodation.",
        ],
      },
      {
        title: "Prolonged or repeated absence",
        paragraphs: [
          "When a pattern of absence emerges, the class teacher alerts the Principal or designated student-support lead and the school contacts the family privately to understand the cause. The discussion should explore barriers such as illness, bullying, disability access, transport, caregiving or an unsafe situation before attendance is treated as a conduct issue.",
          "Where a student may be at risk, staff follow the child-protection process and share only information needed for a safe response. Any legally required reporting or authority referral takes precedence over an informal attendance intervention; the family is not promised secrecy where safety or law requires escalation.",
        ],
      },
      {
        title: "Learning continuity and assessment",
        paragraphs: [
          "Teachers identify essential work missed during an authorised absence and agree a manageable route for the student to rejoin instruction. Work is prioritised to support learning rather than used as a penalty for being absent. The Assessment and Examination Policy governs missed tests, rescheduling and any evidence needed for an alternative arrangement.",
          "The Academy monitors attendance alongside participation and learning information, but a percentage alone does not explain why a student was absent. Any class-level attendance target, examination eligibility rule or legal threshold must be taken from a current applicable direction and communicated accurately; this policy sets no invented numerical requirement.",
        ],
      },
      {
        title: "Responsibilities and review",
        paragraphs: [
          "Teachers maintain the daily register and alert the office to an unexplained absence; the office maintains authorised updates and parent contacts; the Principal reviews significant or repeated patterns and ensures the response is supportive and consistent. Parents provide accurate updates and notify the school of changed emergency contacts.",
          "Management reviews attendance patterns and procedures periodically, including whether groups of students face access barriers. Individual records are kept securely under the Academy record schedule and privacy policy. A parent may request correction of a factual entry or raise a concern through the Grievance Redressal Policy.",
        ],
      },
    ],
    references: [
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable.",
      "CBSE Affiliation Bye-Laws and current examination directions, where applicable.",
      "Rights of Persons with Disabilities Act, 2016, for applicable accessibility and accommodation duties.",
    ],
    relatedPolicySlugs: [
      "admission-policy",
      "student-discipline-policy",
      "homework-policy",
      "assessment-examination-policy",
      "health-wellness-policy",
    ],
  },
  {
    slug: "student-discipline-policy",
    title: "Student Discipline Policy",
    description:
      "A fair, age-appropriate approach to student conduct, safety and restoration of a respectful learning environment.",
    sections: [
      {
        title: "Purpose, dignity and scope",
        paragraphs: [
          "The Academy uses discipline to protect learning, safety and mutual respect, not to shame or control a child. This policy applies to conduct on campus, on school transport, during an Academy activity and through a digital space where the conduct materially affects student safety or school participation.",
          "Every response must respect the student's dignity, age, understanding, disability-related needs and right to be heard. No disciplinary decision may authorise corporal punishment, degrading treatment, discrimination or denial of a right protected by law. A safety concern is handled first as a safeguarding matter, even when it also involves a breach of school rules.",
        ],
      },
      {
        title: "Expected conduct and prohibited responses",
        paragraphs: [
          "Students are expected to follow reasonable classroom and campus instructions, respect the safety and property of others, and raise disagreement without threats or violence. Staff explain expectations at an age-appropriate level and model the calm conduct they expect from students.",
        ],
        bulletItems: [
          "Physical punishment, humiliation, threatening language and discriminatory treatment are prohibited.",
          "Retaliation against a student who reports harm or participates in a review is not permitted.",
          "A student's disability, health need, language difference or family circumstance must not be treated as misconduct.",
        ],
      },
      {
        title: "Prevention and classroom practice",
        paragraphs: [
          "Teachers reduce avoidable conflict through clear routines, predictable instructions, active supervision and constructive feedback. Where behaviour signals unmet learning, emotional or accessibility needs, the teacher consults the class team and family rather than relying only on sanctions.",
          "Classroom responses should be proportionate and connected to the conduct. A reminder, supported reflection, repair of affected work or structured meeting may be appropriate for a minor incident; serious or repeated conduct is referred to the Principal for an individual review and support plan.",
        ],
      },
      {
        title: "Reviewing an incident fairly",
        paragraphs: [
          "The staff member receiving a concern records what was directly observed, the date and any immediate safety action. The student is given a private, developmentally appropriate opportunity to explain, and relevant witnesses are approached separately. Staff distinguish observation from assumption and avoid asking a student to repeat a distressing account unnecessarily.",
          "A decision-maker reviews the available information, the student's prior support, the effect on others and any relevant accommodation before deciding on a response. Where practicable, the person deciding an appeal should not be the only person who made the initial decision.",
        ],
        numberedItems: [
          "Secure immediate safety and arrange first aid or safeguarding support where needed.",
          "Notify the Principal and parent or guardian at an appropriate time, subject to child-safety and legal considerations.",
          "Record the finding, reasons, proportionate action and follow-up date.",
        ],
      },
      {
        title: "Consequences, support and restoration",
        paragraphs: [
          "A consequence must be lawful, proportionate, time-limited where possible and explained to the student and family. The Academy considers whether a restorative conversation or repair can help rebuild trust, but it does not compel a harmed student to meet, forgive or accept contact with another student.",
          "For repeated or serious incidents, the Principal may coordinate academic, counselling, accessibility or family support and set a review date. A measure affecting participation, attendance or continued enrolment requires careful review against applicable law and cannot be imposed simply to avoid investigating an underlying safety concern.",
        ],
      },
      {
        title: "Safeguarding, escalation and records",
        paragraphs: [
          "An allegation involving abuse, sexual conduct, bullying, ragging, self-harm risk or an immediate threat is referred without delay through the relevant specialist procedure. Internal discipline does not replace a report to police or another authority where a law requires that report, and the school does not use peer mediation to resolve a possible offence.",
          "Incident records are factual, access-controlled and retained under the approved school schedule. The student and parent may raise a concern about process or a decision through the Grievance Redressal Policy. Staff must not circulate incident details through class groups or use a public notice to identify a student.",
        ],
      },
      {
        title: "Monitoring and staff accountability",
        paragraphs: [
          "The Principal reviews patterns by location, class and type of incident to identify supervision gaps, inconsistent rules or disproportionate impacts. The purpose of trend review is prevention and support; aggregate figures should not expose an individual student.",
          "Teachers and support staff receive guidance on positive behaviour support, safe communication and referral routes. Management reviews the policy when education or child-protection directions change and after a significant incident reveals a needed improvement.",
        ],
      },
    ],
    references: [
      "Right of Children to Free and Compulsory Education Act, 2009, including applicable protections concerning physical punishment and mental harassment.",
      "Juvenile Justice (Care and Protection of Children) Act, 2015.",
      "Protection of Children from Sexual Offences Act, 2012, where a concern falls within its scope.",
      "CBSE Affiliation Bye-Laws and applicable child-safety directions.",
    ],
    relatedPolicySlugs: [
      "child-protection-policy",
      "pocso-policy",
      "anti-bullying-policy",
      "anti-ragging-policy",
      "grievance-redressal-policy",
    ],
  },
  {
    slug: "child-protection-policy",
    title: "Child Protection & Safeguarding Policy",
    description:
      "The Academy's framework for preventing harm, responding to safeguarding concerns and protecting every student's dignity.",
    sections: [
      {
        title: "Safeguarding commitment and application",
        paragraphs: [
          "SANKAT MOCHAN ACADEMY places the safety and best interests of each child at the centre of its educational work. Safeguarding includes protection from abuse, neglect, exploitation, sexual harm, bullying, unsafe supervision and avoidable exposure to danger. It applies on campus, during transport and off-site activities, and in digital spaces connected with school life.",
          "This policy applies to management, the Principal, teaching and non-teaching staff, transport personnel, contractors, volunteers and visitors while they interact with students. The Academy is applying for CBSE affiliation; this policy describes the school's safeguarding standard and is not a statement that affiliation has been granted.",
        ],
      },
      {
        title: "Safe conduct and professional boundaries",
        paragraphs: [
          "Adults maintain clear, observable and professionally appropriate relationships with students. One-to-one support should take place in a setting that is visible or otherwise safeguarded, use an approved communication channel and be limited to the educational or welfare purpose. Staff do not use private accounts to cultivate secrecy, request personal images or arrange unauthorised meetings with a child.",
          "Physical contact must be necessary, proportionate and consistent with the child's safety, care needs and known preferences. A staff member who is unsure whether an interaction is appropriate pauses, seeks guidance and records the reason when the situation requires it. No cultural practice, instruction or employment status excuses conduct that places a child at risk.",
        ],
      },
      {
        title: "Prevention, supervision and safer operations",
        paragraphs: [
          "The Principal coordinates practical safeguards across arrival and departure, classrooms, toilets and changing areas, playgrounds, laboratories, transport, trips and digital learning. Supervision plans should reflect student age, the activity, visibility and known accessibility or medical needs; a paper roster is not a substitute for active supervision.",
          "Before appointment or engagement, management completes identity, reference and background checks required by law and its approved recruitment procedure. Contractors and visitors receive clear boundaries and are supervised when their work could bring them into contact with students. The school checks that reporting routes and emergency contacts remain current.",
        ],
      },
      {
        title: "Recognising and reporting a concern",
        paragraphs: [
          "Any person who sees, hears or reasonably suspects that a child may be unsafe must report the concern promptly to the Principal or the management-designated safeguarding lead. If the concern involves that person, or an immediate danger exists, the report goes directly to another senior authority and the competent public authority as required. Staff must not wait for proof before reporting a reasonable concern.",
          "The receiving adult listens calmly, reassures the child that the concern is being taken seriously and records the child's words as accurately as possible. Staff do not promise secrecy, investigate the allegation, confront a suspected person or ask leading questions. A report required under POCSO or another law is made to the competent authority without delay; an internal process never replaces that duty.",
        ],
        numberedItems: [
          "Address immediate danger and obtain emergency medical help if required.",
          "Make the appropriate statutory report and preserve the child's privacy.",
          "Notify the Principal or alternate management authority and document the referral.",
          "Arrange safe, non-retaliatory support and review the child's welfare.",
        ],
      },
      {
        title: "Response, family contact and protection from retaliation",
        paragraphs: [
          "The Academy takes proportionate steps to prevent further contact or risk while a competent authority considers a report. Interim arrangements are protective, not a finding of guilt, and should not unfairly burden the child who raised the concern. Any action affecting employment or student discipline follows the relevant procedure and applicable law.",
          "A parent or guardian is informed when it is safe and lawful to do so. If family contact could increase risk, compromise a statutory process or conflict with an authority's direction, the Principal seeks guidance from the competent authority before proceeding. No student, employee or witness may be threatened, isolated or penalised for making a good-faith report.",
        ],
      },
      {
        title: "Confidentiality, records and support",
        paragraphs: [
          "Safeguarding records are stored separately from routine class notes, access is limited to people with a defined role and information is shared only for the child's protection, a lawful report or a fair process. Absolute confidentiality cannot be promised where a child needs protection or a law requires disclosure.",
          "The school records the concern, immediate actions, external referrals, family communication and follow-up without speculation or unnecessary details. It arranges appropriate support and reasonable continuity of learning, while avoiding repeated interviews or public discussion that could cause further harm.",
        ],
      },
      {
        title: "Governance, training and review",
        paragraphs: [
          "The Principal ensures staff know whom to contact, how to make a report and which concerns require external escalation. Management provides induction and periodic refreshers for employees and relevant contractors, and communicates age-appropriate safety information to students and families.",
          "The school reviews this policy at least as part of its regular governance cycle and after a serious incident, an audit finding or a change in applicable law or CBSE direction. Review must check that the safeguarding lead, reporting channels, local authority contacts and supervision arrangements are actually in place before they are described publicly.",
        ],
      },
    ],
    references: [
      "Protection of Children from Sexual Offences Act, 2012 and applicable Rules.",
      "Juvenile Justice (Care and Protection of Children) Act, 2015.",
      "Right of Children to Free and Compulsory Education Act, 2009.",
      "CBSE Affiliation Bye-Laws and current child-safety directions.",
    ],
    relatedPolicySlugs: [
      "pocso-policy",
      "anti-bullying-policy",
      "anti-ragging-policy",
      "student-discipline-policy",
      "visitor-management-policy",
      "grievance-redressal-policy",
    ],
  },
  {
    slug: "pocso-policy",
    title: "POCSO Policy",
    description:
      "Prevention, immediate reporting and child-centred response to concerns within the scope of the POCSO Act.",
    sections: [
      {
        title: "Purpose and statutory priority",
        paragraphs: [
          "The Academy does not tolerate sexual abuse, harassment, exploitation or grooming of a child. This policy sets out a school response that prioritises immediate safety, preserves the child's dignity and supports reporting under the Protection of Children from Sexual Offences Act, 2012 and applicable Rules.",
          "A suspected offence is not a matter for private settlement, informal mediation or an internal fact-finding exercise in place of a statutory report. Every staff member must follow the law's reporting requirements and the directions of the competent authority. The school applies this procedure regardless of a person's position, relationship to the child or employment status.",
        ],
      },
      {
        title: "Prevention and child-safe boundaries",
        paragraphs: [
          "The Principal arranges supervision and professional-boundary practices across teaching, transport, trips, activities and digital communication. Staff use approved channels, avoid secret or unnecessarily private contact, do not request or share sexualised content and raise boundary concerns early. Screening and induction processes follow the checks approved by management and required by applicable directions.",
          "Students receive age-appropriate information about personal safety, trusted adults and how to seek help. The Academy does not place the burden of prevention on children; adults remain responsible for safe environments, attentive supervision and prompt response to warning signs.",
        ],
      },
      {
        title: "Receiving a disclosure or observing a concern",
        paragraphs: [
          "The first adult receiving a disclosure listens without interruption, avoids blame and lets the child speak in their own words. The adult may ask only the minimum open question needed to understand immediate safety; they must not interrogate, test credibility, ask the child to repeat the account to multiple staff or conduct a confrontation.",
          "The listener explains in simple language that the information will be shared with people who can help keep the child safe. They record the child's words as accurately as possible, along with date, time and immediate observations, and promptly alert the competent reporting authority and the Principal or alternate safeguarding authority.",
        ],
        numberedItems: [
          "Secure the child's immediate safety and arrange urgent medical care where needed.",
          "Report to the Special Juvenile Police Unit or local police as required by the POCSO Act and Rules.",
          "Follow directions from the competent authority and preserve relevant information without altering it.",
          "Arrange safe support and document school actions without delaying the statutory report.",
        ],
      },
      {
        title: "Statutory reporting and external investigation",
        paragraphs: [
          "A school employee who knows of or apprehends an offence within the Act's scope must act in accordance with the statutory reporting duty. The Academy does not require a parent, child or employee to obtain management permission before making a report. If management is implicated or unavailable, the reporter contacts the competent authority directly.",
          "The police and other competent authorities lead the criminal investigation. School personnel do not collect statements from potential witnesses, seek a confession, arrange a joint meeting or conduct a parallel inquiry that could interfere with the official process. Any internal employment or safety measure is separate, carefully documented and consistent with authority directions.",
        ],
      },
      {
        title: "Immediate protection and family communication",
        paragraphs: [
          "The Principal coordinates a safety plan that prevents unnecessary contact, protects the child's access to education and avoids placing responsibility on the child to manage the alleged offender. The plan is reviewed when new information or authority directions arise; it is not a determination of criminal liability.",
          "A parent or guardian is contacted as soon as it is safe and lawful to do so. Where a family member may be involved, contact could increase risk or an authority directs otherwise, the school seeks guidance before sharing details. Staff do not publish or circulate the child's identity, image, account or identifying particulars.",
        ],
      },
      {
        title: "Privacy, support and records",
        paragraphs: [
          "Information is disclosed only to those required to protect the child, make a statutory report or comply with a lawful direction. Staff protect records from class groups, informal messaging and general student files. They do not promise absolute confidentiality or use identifying details in training material.",
          "The Academy records the date and substance of the report, person contacted, reference information provided by the authority, safety steps and support offered. The record is securely maintained and shared only as the law permits. The school cooperates with authorised professionals while avoiding repeated interviews or unnecessary requests for details.",
        ],
      },
      {
        title: "Training, supervision and review",
        paragraphs: [
          "All staff receive clear instruction on recognising a concern, the immediate reporting route, the limits of their role and the prohibition on retaliation. The Principal checks that alternate reporting arrangements exist for a conflict involving the usual contact person and that emergency and police contact details are current.",
          "Management reviews implementation after training, audits and incidents, and whenever the POCSO framework or relevant CBSE directions change. The review should verify that the published policy matches the school's actual contacts and that no internal form or approval step delays a legally required report.",
        ],
      },
    ],
    references: [
      "Protection of Children from Sexual Offences Act, 2012 and Protection of Children from Sexual Offences Rules, 2020, as applicable.",
      "Juvenile Justice (Care and Protection of Children) Act, 2015.",
      "CBSE Affiliation Bye-Laws and current child-safety directions.",
    ],
    relatedPolicySlugs: [
      "child-protection-policy",
      "anti-bullying-policy",
      "visitor-management-policy",
      "student-discipline-policy",
      "grievance-redressal-policy",
    ],
  },
  {
    slug: "anti-bullying-policy",
    title: "Anti-Bullying Policy",
    description:
      "Prevention and response to repeated intimidation, exclusion, harassment and cyberbullying affecting students.",
    sections: [
      {
        title: "Meaning, purpose and scope",
        paragraphs: [
          "Bullying is repeated or sustained behaviour that uses a real or perceived imbalance of power to intimidate, humiliate, isolate or harm another student. It may be physical, verbal, social, discriminatory or digital. A single serious threat or assault may require immediate action even if it does not meet this working description.",
          "The policy applies in classrooms, corridors, transport, school activities and online spaces where conduct affects a student's safety or access to education. Staff consider context and impact rather than dismissing conduct as a joke, ordinary conflict or a matter children must settle alone.",
        ],
      },
      {
        title: "Prevention and a respectful school climate",
        paragraphs: [
          "Teachers establish clear expectations, supervise less visible spaces and respond consistently to targeted teasing, coercion and exclusion. Age-appropriate classroom work explains how to seek help, how bystanders can report safely and why a group chat or repost can extend harm beyond the school day.",
          "Students are encouraged to support peers without confronting a person when that could increase risk. Families should raise a concern through the school rather than circulating names, images or accusations in parent groups. Staff model respectful disagreement and do not use labels that define a child by one incident.",
        ],
      },
      {
        title: "Reporting and initial protection",
        paragraphs: [
          "A student, parent, employee or witness may report to a teacher, the Principal or the school office. A report can be verbal or written and should identify what happened, when and where, who may need protection and any available message or record. A child should not be required to complete a lengthy form before immediate help is provided.",
          "The receiving adult listens privately, thanks the reporter and checks whether there is an immediate threat, injury, self-harm risk or sexual-safety concern. The school makes a prompt interim plan, such as closer supervision or safe transition arrangements, without making the reporting student responsible for avoiding the behaviour.",
        ],
      },
      {
        title: "Assessment and proportionate response",
        paragraphs: [
          "The Principal or a designated staff member reviews relevant accounts separately, distinguishes repeated targeted conduct from a mutual disagreement and considers the effect on the student who reported harm. Any request to preserve digital evidence is limited to material relevant to the concern and is handled under the Privacy and IT Acceptable Use policies.",
          "The school selects a response proportionate to the conduct, age, safety risk and history. Support may include supervised separation, family meetings, counselling referral, behaviour expectations and follow-up monitoring. Restorative work is used only when safe and voluntary; it is not appropriate where coercion, sexual harm or a serious power imbalance makes it unsafe.",
        ],
        numberedItems: [
          "Record the concern and immediate safety measures.",
          "Speak with the involved students separately and fairly.",
          "Consult parents or guardians at a safe and appropriate stage.",
          "Set a follow-up check and escalate serious or repeated conduct.",
        ],
      },
      {
        title: "Cyberbullying and serious safeguarding concerns",
        paragraphs: [
          "Online conduct may include threats, humiliating posts, impersonation, sharing private images or repeated hostile messages. Staff do not ask students to forward intimate or illegal imagery. They preserve only the minimum relevant details, protect the affected child's identity and refer suspected offences to the appropriate authority under applicable law.",
          "A report involving sexual exploitation, abuse, a credible threat or another suspected offence is handled immediately under the Child Protection and POCSO procedures. The school does not investigate such a matter as ordinary bullying or promise that it can be resolved internally.",
        ],
      },
      {
        title: "Privacy, non-retaliation and records",
        paragraphs: [
          "Information is shared only with people who need it to protect students and make a fair decision. The school avoids public class announcements that identify an alleged target or respondent and keeps incident records separate from routine academic comments.",
          "Retaliation, pressuring a witness to withdraw, or punishing a student for a good-faith report is itself a serious conduct concern. A student or parent who believes the response was incomplete may ask the Principal or management for a review through the Grievance Redressal Policy.",
        ],
      },
      {
        title: "Monitoring, education and review",
        paragraphs: [
          "The Principal reviews incident patterns, locations and repeat reports to identify gaps in supervision or school culture. Any trend review uses de-identified information where possible and leads to practical prevention, not a public ranking of classes or students.",
          "The Academy provides age-appropriate awareness for students and guidance for staff and families. Management reviews this policy with the child-safeguarding framework and updates it when legal or education directions change or when monitoring shows that a reporting route is not working.",
        ],
      },
    ],
    references: [
      "Right of Children to Free and Compulsory Education Act, 2009.",
      "Protection of Children from Sexual Offences Act, 2012, where conduct falls within its scope.",
      "Juvenile Justice (Care and Protection of Children) Act, 2015.",
      "Information Technology Act, 2000, where applicable to online conduct.",
    ],
    relatedPolicySlugs: [
      "child-protection-policy",
      "pocso-policy",
      "anti-ragging-policy",
      "student-discipline-policy",
      "it-acceptable-use-policy",
      "grievance-redressal-policy",
    ],
  },
  {
    slug: "anti-ragging-policy",
    title: "Anti-Ragging Policy",
    description:
      "A clear prohibition on coercive initiation, intimidation and degrading treatment in the school community.",
    sections: [
      {
        title: "Purpose and school-context definition",
        paragraphs: [
          "The Academy prohibits conduct commonly described as ragging: coercive, humiliating or intimidating treatment framed as initiation, seniority, tradition or entertainment. In a school setting this may include forcing a student to perform an act, surrender belongings, use degrading names, accept unwanted contact or remain silent about mistreatment.",
          "The prohibition applies to students, employees and other persons interacting with students during school hours, transport, events and school-related digital activity. The Academy's use of the term describes its own safety rule and does not imply that regulations written specifically for higher-education institutions apply to this school.",
        ],
      },
      {
        title: "Prevention and supervision",
        paragraphs: [
          "The Principal ensures that student orientation, class activities and peer leadership do not create an unchecked hierarchy or permit older students to control younger students. Staff supervise transition areas, transport and events where conduct may occur outside direct classroom view.",
          "No student group, committee or senior student may impose tasks, rituals, penalties or access conditions on another student. A school-approved mentoring activity must have a defined educational purpose, staff oversight and a clear way for a student to decline or report discomfort.",
        ],
        bulletItems: [
          "Do not disguise coercion as a joke, tradition or team-building exercise.",
          "Do not compel a student to keep a humiliating or unsafe act secret.",
          "Report intimidation early, before a pattern escalates or becomes normalised.",
        ],
      },
      {
        title: "Reporting and immediate safety",
        paragraphs: [
          "A student or family may report to a teacher, the Principal, the school office or another management-designated contact. The adult receiving the concern listens privately, checks for immediate danger or injury, records the basic facts and alerts the Principal. A student is not required to confront the person or prove a pattern before protection is arranged.",
          "The Academy takes prompt steps to prevent further contact or retaliation while it reviews the concern. Where conduct suggests a criminal offence, abuse, sexual harm or serious injury, staff refer the matter to the competent authority under applicable law and the relevant child-protection procedure; an internal discipline process is not a substitute.",
        ],
      },
      {
        title: "Fair review and proportionate action",
        paragraphs: [
          "The Principal or an impartial designee considers accounts separately, checks available records and gives each involved student an age-appropriate opportunity to respond. The school distinguishes an unwanted coercive act from a consensual, supervised activity and does not dismiss a report because the respondent calls it a prank.",
          "Any school action is proportionate to the conduct, the student's age and the safety risk. It may include supervision changes, family communication, counselling support, disciplinary measures permitted by law and monitoring for recurrence. A restorative conversation is not imposed where a student feels unsafe or where the conduct requires external reporting.",
        ],
      },
      {
        title: "Support, confidentiality and non-retaliation",
        paragraphs: [
          "The affected student is offered a safe adult contact and reasonable support to continue learning. Interim arrangements should reduce risk without isolating the reporting student or implying that they caused the incident. Families are contacted at a safe and appropriate stage, subject to statutory duties and any direction from a competent authority.",
          "Incident details are shared only with people who need the information for protection or a fair review. Threats, pressure to withdraw a report, online targeting or exclusion after a disclosure are treated as further conduct concerns. The school does not guarantee secrecy where safeguarding or law requires escalation.",
        ],
      },
      {
        title: "Records and escalation",
        paragraphs: [
          "The Academy records the date, nature of the concern, immediate protections, review steps, decision and follow-up. Information is stored securely under the approved retention schedule, not circulated in class or parent groups. A family that disagrees with the handling may request a management review through the Grievance Redressal Policy.",
          "If the ordinary reporting contact is involved in the concern or does not respond, the student or family may approach another senior school authority or the appropriate public authority. No internal approval is required before a report that is permitted or required by law.",
        ],
      },
      {
        title: "Education, monitoring and review",
        paragraphs: [
          "Staff and students receive age-appropriate guidance about respectful peer relationships, coercion and safe reporting. The Principal reviews incident locations and patterns to improve supervision and to ensure student leadership arrangements remain voluntary and adult-supported.",
          "Management reviews this policy alongside child protection, discipline and anti-bullying procedures after a serious incident or change in applicable directions. Review checks that reporting contacts, student guidance and escalation arrangements are current and understood.",
        ],
      },
    ],
    references: [
      "Right of Children to Free and Compulsory Education Act, 2009.",
      "Juvenile Justice (Care and Protection of Children) Act, 2015.",
      "Protection of Children from Sexual Offences Act, 2012, where applicable.",
      "Applicable state education directions and CBSE child-safety guidance.",
    ],
    relatedPolicySlugs: [
      "child-protection-policy",
      "pocso-policy",
      "anti-bullying-policy",
      "student-discipline-policy",
      "grievance-redressal-policy",
    ],
  },
  {
    slug: "posh-policy",
    title: "POSH Policy",
    description:
      "Prevention and lawful redressal of sexual harassment at the Academy workplace, with separate child-safety escalation.",
    sections: [
      {
        title: "Purpose, coverage and legal position",
        paragraphs: [
          "SANKAT MOCHAN ACADEMY is committed to a workplace in which employees can work with dignity and without sexual harassment. This policy applies to employees and other persons at the workplace, including conduct during school duties, work-related travel, training, events and authorised digital communication, to the extent provided by applicable law.",
          "The school will establish and publish the complaint mechanism required by the Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013, including an Internal Committee where the statutory conditions require one. The Academy must confirm the committee's current composition and contact details before publishing them; this policy does not invent names or replace the statutory process.",
        ],
      },
      {
        title: "Prohibited conduct and prevention",
        paragraphs: [
          "Sexual harassment may include unwelcome physical, verbal, written or digital conduct of a sexual nature and other conduct covered by the Act. Whether a complaint falls within the statutory definition is determined through the prescribed process, not by an informal vote among colleagues.",
          "Management prevents harassment through clear conduct expectations, respectful supervision, accessible reporting information and training appropriate to staff roles. Employment decisions must not be used to solicit personal favours, punish rejection or disadvantage a person who raises a concern.",
        ],
      },
      {
        title: "Making a complaint and urgent protection",
        paragraphs: [
          "A person may submit a complaint using the statutory committee or other designated channel published by the Academy. The complaint mechanism should explain how to seek assistance with a written complaint where the law provides for it. If the respondent is a member of the ordinary reporting line, the complainant may use the alternate statutory route or the competent authority.",
          "Where immediate safety, health or retaliation risk exists, the complainant may request interim protection through the statutory process. Management will not promise a particular measure before the authorised committee or competent authority considers the request, and urgent protection does not replace a fair inquiry.",
        ],
      },
      {
        title: "Inquiry, fairness and statutory process",
        paragraphs: [
          "A complaint within the Act's scope is handled by the committee or authority designated under the law, following the applicable procedure and timelines. The Academy does not substitute a manager's informal discussion for a statutory inquiry, require a complainant to confront the respondent, or direct a person to withdraw a complaint.",
          "All parties are treated fairly, given the process applicable to them and protected from prejudgment. Any workplace measure is based on the committee's recommendation or a lawful management decision and is recorded with its authority. A criminal allegation may also require referral to police or another authority; the internal workplace process does not obstruct that duty.",
        ],
      },
      {
        title: "Child-safety concerns and separate procedures",
        paragraphs: [
          "A concern involving a student or another child is referred immediately to the Child Protection and POCSO procedures as appropriate. A workplace complaint channel cannot be used to delay a report required under child-protection law, and no employee should interview a child to establish the facts for an internal workplace inquiry.",
          "Where a staff member raises a workplace complaint and the same events may affect a child, the school coordinates with competent authorities while keeping the statutory processes distinct. Information is shared only as required for safety, the inquiry or a lawful report.",
        ],
      },
      {
        title: "Confidentiality, records and non-retaliation",
        paragraphs: [
          "Complaint records, inquiry material and identities are protected in the manner and to the extent required by law. Staff must not circulate allegations through staff groups, discuss a live matter with students or use the process for gossip. Confidentiality does not prevent a disclosure the law requires or a person needs to make for legal representation or safety.",
          "Retaliation, intimidation, adverse treatment or interference with a witness is prohibited. Records are maintained by the authorised committee or officer and retained according to applicable requirements. Access is limited to those who have a lawful role in the process.",
        ],
      },
      {
        title: "Training, oversight and policy review",
        paragraphs: [
          "Management ensures employees know the current complaint contact, the alternate route for a conflict of interest and the difference between the POSH process and child-safeguarding reporting. Training is recorded and refreshed when procedures or legal requirements change.",
          "The Academy reviews this policy with the statutory committee or designated authority and verifies that the published process, committee details and annual reporting arrangements reflect current law. Any policy text must be updated promptly if the committee or competent authority changes.",
        ],
      },
    ],
    references: [
      "Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 and applicable Rules.",
      "Protection of Children from Sexual Offences Act, 2012, where a child-safety concern is involved.",
      "Applicable service, employment and workplace requirements.",
    ],
    relatedPolicySlugs: [
      "staff-code-of-conduct",
      "grievance-redressal-policy",
      "child-protection-policy",
      "pocso-policy",
      "privacy-policy",
    ],
  },
  {
    slug: "grievance-redressal-policy",
    title: "Grievance Redressal Policy",
    description:
      "A transparent route for students, families and staff to raise concerns and seek a reasoned response.",
    sections: [
      {
        title: "Purpose, access and matters covered",
        paragraphs: [
          "The Academy provides a clear way to raise concerns about school decisions, communication, admissions, fees, facilities, staff conduct, accessibility or service delivery. Students, parents or guardians, employees and other affected persons may use the process without needing to identify the correct department in advance.",
          "A grievance is acknowledged and directed to the person able to review it. This internal route does not limit a person's right to approach a statutory body, regulator, police or court where appropriate. Immediate danger and legally reportable safeguarding concerns must be escalated at once, not placed in an ordinary queue.",
        ],
      },
      {
        title: "How to raise a concern",
        paragraphs: [
          "A grievance may be submitted in writing to the school office or through an official contact channel published by the Academy. It should describe what happened, when it occurred, the outcome sought and how the school can contact the complainant. A student may ask a trusted adult to help communicate a concern.",
          "The school should assist a person who cannot reasonably submit a written account and make practical adjustments for language, disability or access needs. A complaint is not rejected solely because it lacks technical terminology or supporting documents that the complainant cannot obtain.",
        ],
        bulletItems: [
          "Include only information relevant to the concern.",
          "Identify an urgent safety or wellbeing risk at the start.",
          "Keep a copy of the message and any acknowledgement received.",
        ],
      },
      {
        title: "Triage, acknowledgement and review",
        paragraphs: [
          "The receiving office records the date, acknowledges receipt and identifies an appropriate reviewer. Urgent safety matters are immediately referred to the Principal or competent authority; routine concerns are assigned to the administrator responsible for the subject. If the complaint concerns that reviewer, it is routed to another senior management authority.",
          "The reviewer gathers relevant records, speaks with affected people fairly and gives each person an appropriate opportunity to provide information. The school aims to respond within a reasonable period and communicates an update when a review needs longer. A particular outcome or deadline is not promised where it depends on an external authority or statutory procedure.",
        ],
      },
      {
        title: "Decision, remedy and escalation",
        paragraphs: [
          "A response explains the decision, the information considered and any action the Academy can take. A remedy may include correcting a record, clarifying a procedure, arranging support, reviewing a service or explaining why a requested action cannot lawfully or practically be taken. The response protects other people's private information.",
          "A complainant who remains concerned may request review by the Principal or management, identifying the point that remains unresolved. The Academy records the escalation and response. External statutory or legal remedies remain available and need not wait for an internal review where a law or urgent circumstance allows direct action.",
        ],
      },
      {
        title: "Specialist routes that must not be delayed",
        paragraphs: [
          "A complaint alleging sexual abuse or another offence against a child is handled under the POCSO and Child Protection policies, including any report required to police or another competent authority. A workplace sexual-harassment complaint follows the statutory POSH mechanism. The grievance office may help route a concern but cannot replace either process.",
          "A medical emergency, credible threat, fire or transport danger is reported immediately through the relevant emergency procedure. A data-protection request is referred to the privacy contact, and an admission or fee complaint is reviewed with the corresponding policy. Where multiple routes apply, the school coordinates them without making the complainant repeat information unnecessarily.",
        ],
      },
      {
        title: "Fairness, privacy and protection from retaliation",
        paragraphs: [
          "The Academy handles grievances impartially and shares details only with people who need them to assess or resolve the concern. A person named in a complaint is not treated as having established guilt before a fair review. The school may take proportionate interim steps to protect safety while avoiding unnecessary prejudice.",
          "Retaliation against a person who raises a good-faith concern, assists a review or seeks an external remedy is prohibited. Knowingly fabricated evidence may be addressed through a fair process, but an unsubstantiated complaint is not by itself proof of bad faith.",
        ],
      },
      {
        title: "Records, trend review and accountability",
        paragraphs: [
          "The school maintains a secure record of the complaint, reviewer, key steps, response and closure or escalation. Records are retained under the approved schedule and are not kept in a general student or staff file unless a specific lawful purpose requires it.",
          "Management periodically reviews the type and recurrence of concerns to identify service problems, inaccessible processes or training needs. The review uses aggregated information where practicable. The Principal ensures that current contact channels are visible and that complaints involving senior leadership have an independent alternate route.",
        ],
      },
    ],
    references: [
      "CBSE Affiliation Bye-Laws and applicable school governance directions.",
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable.",
      "Sexual Harassment of Women at Workplace Act, 2013, for workplace complaints.",
      "Protection of Children from Sexual Offences Act, 2012, for child-safety reports.",
    ],
    relatedPolicySlugs: [
      "posh-policy",
      "pocso-policy",
      "child-protection-policy",
      "student-discipline-policy",
      "fee-policy",
      "privacy-policy",
    ],
  },
  {
    slug: "staff-code-of-conduct",
    title: "Staff Code of Conduct",
    description:
      "Professional standards for employees and other adults working with the Academy community.",
    sections: [
      {
        title: "Purpose and professional standard",
        paragraphs: [
          "Every adult working for SANKAT MOCHAN ACADEMY contributes to a student's safety, learning and trust in the institution. This code sets a common minimum for respectful conduct, reliable work, honest communication and responsible use of authority. It applies to employees and, where relevant, contractors, volunteers and persons representing the Academy.",
          "The code operates alongside appointment terms, statutory duties and role-specific procedures. If a legal requirement or a formal direction sets a higher standard, that requirement governs. A staff member should seek clarification from the Principal or management when a duty is unclear rather than assume that silence is permission.",
        ],
      },
      {
        title: "Student relationships and safeguarding",
        paragraphs: [
          "Staff treat students fairly, protect their dignity and maintain appropriate professional boundaries. One-to-one interactions should be visible or safeguarded, necessary for the school purpose and conducted through approved channels. Staff must not seek secrecy, private favours or personal contact with a child outside an authorised school activity.",
          "Any suspicion of abuse, sexual harm, neglect, bullying or unsafe practice is reported promptly under the Child Protection and POCSO policies. The staff member does not investigate independently, promise confidentiality or retaliate against a reporter. A concern involving the usual contact person is taken to another senior authority or the competent public authority.",
        ],
      },
      {
        title: "Teaching, fairness and professional respect",
        paragraphs: [
          "Teachers plan and deliver learning responsibly, maintain accurate records and assess students against communicated expectations. Feedback should be specific and constructive; public humiliation, discriminatory treatment, corporal punishment and threats are incompatible with this code.",
          "Staff respect colleagues, families and visitors, use professional language and address disagreements through appropriate channels. They should not undermine a colleague in front of students or make promises about admission, fees, results or affiliation outside their authority.",
        ],
      },
      {
        title: "Confidentiality, conflicts and institutional resources",
        paragraphs: [
          "Personal, educational, health, employment and safeguarding information is accessed only for a legitimate role-related need. Staff do not copy school data to personal storage, share credentials, post student images without approved authority or discuss private matters in public spaces.",
          "A financial, personal or family interest that could affect a school decision must be disclosed to the Principal or management. School property, funds, accounts and working time are used for authorised purposes. Gifts, outside work or personal relationships must not influence student treatment, procurement or employment decisions.",
        ],
      },
      {
        title: "Attendance, communication and digital behaviour",
        paragraphs: [
          "Employees follow approved duty hours, attendance recording and leave procedures and notify the responsible supervisor promptly when an absence or delay affects student supervision. A handover must identify unfinished safety or learning responsibilities without disclosing unrelated personal information.",
          "Staff use school-approved digital systems for school work, protect devices and report suspicious messages or accidental disclosure. Online comments made in a personal capacity must not reveal confidential school information or suggest an official Academy position without authorisation.",
        ],
      },
      {
        title: "Reporting concerns and accountability",
        paragraphs: [
          "A staff member who observes misconduct, a safety hazard, financial irregularity, privacy incident or breach of professional boundaries raises it with the appropriate senior person. A statutory report is made directly to the competent authority when required; internal notification does not replace it.",
          "Allegations are assessed fairly, with attention to the safety of students and the rights of all parties. Management may take proportionate interim steps while reviewing a concern. Any employment action follows applicable law, appointment terms and a documented process; a complaint alone is not a finding.",
        ],
      },
      {
        title: "Induction, review and related requirements",
        paragraphs: [
          "The Principal ensures staff receive this code during induction and are told where to find child-protection, POSH, IT, leave, transport and emergency procedures. Supervisors address recurring issues through coaching and formal action where appropriate, and maintain records of training and material decisions.",
          "Management reviews this code periodically and whenever law, school operations or a serious incident identifies a gap. Staff may ask a question or report a concern without retaliation. The current version must be communicated clearly and must not be replaced by an informal verbal rule.",
        ],
      },
    ],
    references: [
      "CBSE Affiliation Bye-Laws and applicable education directions.",
      "Right of Children to Free and Compulsory Education Act, 2009.",
      "Protection of Children from Sexual Offences Act, 2012.",
      "Sexual Harassment of Women at Workplace Act, 2013, where applicable.",
    ],
    relatedPolicySlugs: [
      "child-protection-policy",
      "pocso-policy",
      "posh-policy",
      "leave-policy",
      "it-acceptable-use-policy",
      "grievance-redressal-policy",
    ],
  },
  {
    slug: "leave-policy",
    title: "Leave Policy",
    description:
      "A consistent process for employee leave requests, safe cover arrangements and attendance records.",
    sections: [
      {
        title: "Purpose, scope and governing terms",
        paragraphs: [
          "This policy explains how employees request and record leave so that personal needs are handled consistently and student supervision and school operations remain safe. It applies to Academy employees; employment categories may have different entitlements under their appointment terms, approved service rules or applicable law.",
          "The Academy does not use this general policy to invent a fixed number of leave days or remove a statutory entitlement. Management must maintain the current leave schedule for each employment category and communicate it through an approved staff document. If an applicable law or signed employment term provides a more favourable or mandatory condition, that condition governs.",
        ],
      },
      {
        title: "Requesting planned leave",
        paragraphs: [
          "An employee submits a planned leave request to the designated supervisor using the current staff channel and gives reasonable notice where circumstances allow. The request identifies dates, the type of leave claimed under the applicable service rules and any handover needed; it should not include private medical details beyond what is necessary to administer the request.",
          "The supervisor considers the applicable entitlement, timing, staffing and student-safety cover, then communicates approval or a reasoned alternative. An employee should not treat a request as approved until confirmation is received, except where an urgent or legally protected absence cannot reasonably be notified in advance.",
        ],
      },
      {
        title: "Illness, emergency and protected absence",
        paragraphs: [
          "An employee unable to attend because of illness or an emergency notifies the supervisor as soon as practicable and provides an expected return date when known. The school may request documentation only where the service rules or applicable law permit and the request is proportionate to the purpose.",
          "Maternity, disability-related, workplace injury, family-care and other protected absences are handled under the governing statute and approved service conditions. The employee is directed to the appropriate confidential contact; a manager must not discourage a lawful claim or share sensitive details with colleagues who do not need them.",
        ],
      },
      {
        title: "Handover and continuity of school duties",
        paragraphs: [
          "Before planned leave, an employee agrees a practical handover of lesson plans, student support, assessment dates, safety duties and time-sensitive administrative work with the supervisor. The handover contains only information needed by the cover person and identifies any unresolved safeguarding or medical concern requiring attention.",
          "The Principal or supervisor arranges substitute coverage based on available staff and role requirements. No employee should be asked to leave a student unsupervised or transfer confidential records through an unapproved personal account in order to complete a handover.",
        ],
      },
      {
        title: "Approval, records and return to work",
        paragraphs: [
          "The authorised supervisor verifies the employee's leave balance and applicable category before approval and records the decision in the official attendance system. If a request cannot be approved as submitted, the employee is told the operational reason and any alternative dates or lawful leave category that may apply.",
          "On return, the employee confirms the attendance record and resumes duties under the agreed plan. A prolonged absence or workplace adjustment may be discussed privately with management. The purpose is to support a safe return, not to ask for unnecessary diagnosis details or penalise an employee for protected leave.",
        ],
      },
      {
        title: "Disputes, privacy and fair treatment",
        paragraphs: [
          "Leave and attendance records are accessible only to staff who administer employment or operational cover. Medical and family information is handled as confidential personal information under the Privacy Policy and applicable law.",
          "An employee who believes a request was recorded or decided incorrectly may ask the supervisor to review it and then use the Grievance Redressal Policy. Decisions should be consistent across comparable circumstances, subject to statutory rights, role requirements and documented operational reasons.",
        ],
      },
      {
        title: "Monitoring and annual review",
        paragraphs: [
          "Management reviews aggregate leave patterns to plan coverage and check that policies are applied consistently, without treating lawful absence as misconduct. Supervisors should identify recurring staffing pressure early and propose a coverage plan rather than discourage employees from using an entitlement.",
          "The Academy reviews this policy and its separate category-specific leave schedule when employment law, appointment terms or school operations change. The current schedule and approval contacts must be maintained as controlled staff documents and not inferred from an outdated website summary.",
        ],
      },
    ],
    references: [
      "Applicable central and state employment and social-security laws.",
      "The employee's appointment terms and approved Academy service rules.",
      "CBSE Affiliation Bye-Laws, where relevant to staffing and school administration.",
    ],
    relatedPolicySlugs: [
      "staff-code-of-conduct",
      "posh-policy",
      "grievance-redressal-policy",
      "health-wellness-policy",
    ],
  },
  {
    slug: "transport-policy",
    title: "School Transport Safety Policy",
    description:
      "Operational safeguards for authorised school transport, route supervision and safe student handover.",
    sections: [
      {
        title: "Purpose, scope and safety priority",
        paragraphs: [
          "The Academy treats travel to and from school as a safeguarding responsibility whenever transport is arranged or authorised by the school. This policy applies to school-owned or contracted vehicles, drivers, attendants, route coordinators and students using those services. It does not replace the statutory duties of a vehicle owner, permit holder or transport authority.",
          "Management confirms that each vehicle and route meets the motor-vehicle, permit, fitness, insurance and school-safety requirements applicable to its type and location before service begins. A vehicle is not used when a required document is missing, a safety defect remains unresolved or the competent authority has restricted its operation.",
        ],
      },
      {
        title: "Vehicle, driver and attendant controls",
        paragraphs: [
          "The transport coordinator maintains current vehicle documents, driver authorisation and inspection records and verifies that the assigned driver and attendant know the route, student list, emergency contact process and child-safeguarding boundaries. Contractors must be told the Academy's reporting requirements before they are permitted to serve students.",
          "The vehicle is maintained on a preventive schedule and checked before departure for roadworthiness, required safety equipment, doors, seating and obvious hazards. Only the approved passenger capacity is used. A driver must not operate while fatigued, impaired or using a phone in a manner prohibited by law.",
        ],
      },
      {
        title: "Boarding, supervision and handover",
        paragraphs: [
          "Students board and leave only at authorised stops and under the supervision arrangements approved for that route. The attendant or designated staff member checks attendance against the current list and reports a mismatch immediately. A child is released only to an authorised adult where the route requires adult handover; changes to collection arrangements are confirmed through an official parent channel.",
          "No child may be left unattended in a vehicle at the end of a route or during a breakdown. The crew follows a sweep-and-confirm procedure before the vehicle is parked and reports completion to the transport coordinator. Students are instructed in age-appropriate boarding, seating and emergency conduct without placing responsibility for vehicle safety on them.",
        ],
      },
      {
        title: "Routes, delays and vehicle incidents",
        paragraphs: [
          "The Academy publishes route, stop and timing information to affected families and communicates a material change before it takes effect where practicable. A delay, breakdown, route diversion or unauthorised stop is reported promptly to the coordinator, who updates families and arranges a safe alternative when needed.",
          "In a collision, medical event, fire, missing student or other emergency, the crew first secures the children and contacts emergency services as appropriate, then notifies the Academy and families. The scene and relevant records are preserved where safe and lawful. A staff member does not make public statements or speculate about fault.",
        ],
      },
      {
        title: "Student conduct and accessibility",
        paragraphs: [
          "Students follow reasonable instructions that protect safe boarding and travel. Misconduct is addressed under the Student Discipline Policy and must not result in a child being left at an unsafe location or denied an immediate route home without a safe handover plan.",
          "Families may raise accessibility, medical or seating needs with the transport coordinator so practical arrangements can be considered. The Academy confirms what support is available for the specific route and consults the family where a safe adjustment cannot immediately be made. Student health or disability information is shared only with personnel who need it for safe transport.",
        ],
      },
      {
        title: "Reporting, records and complaints",
        paragraphs: [
          "Parents, students and transport personnel may report a safety concern to the coordinator or Principal. Reports involving misconduct toward a child are escalated immediately under the Child Protection and POCSO procedures and to the competent authority where required; an internal transport review cannot delay a statutory report.",
          "The Academy keeps approved route lists, vehicle checks, driver records, attendance, incident reports and family notifications in controlled files. A transport complaint is reviewed through the Grievance Redressal Policy, and a serious incident triggers a review of the route, supervision and contractor controls before service resumes.",
        ],
      },
      {
        title: "Training, monitoring and review",
        paragraphs: [
          "Drivers, attendants and coordinators receive role-specific instruction on student safeguarding, safe boarding, emergency contacts and the no-child-left-behind check. The school records completion and refreshes the guidance after a route change, incident or relevant direction.",
          "Management audits permits, maintenance, route supervision and incident follow-up at regular intervals. The policy is reviewed against current Central Motor Vehicles Rules, state requirements and CBSE safety directions; responsibility for publishing current route contacts and emergency arrangements remains with the Academy.",
        ],
      },
    ],
    references: [
      "Motor Vehicles Act, 1988 and Central Motor Vehicles Rules, 1989, as applicable.",
      "Applicable Uttar Pradesh transport and school-vehicle directions.",
      "CBSE safety guidance and Affiliation Bye-Laws, where applicable.",
      "Protection of Children from Sexual Offences Act, 2012, for child-safeguarding concerns.",
    ],
    relatedPolicySlugs: [
      "child-protection-policy",
      "pocso-policy",
      "fire-emergency-policy",
      "first-aid-policy",
      "visitor-management-policy",
    ],
  },
  {
    slug: "fire-emergency-policy",
    title: "Fire & Emergency Evacuation Policy",
    description:
      "Preparedness, evacuation and accountability measures for fire and other immediate campus emergencies.",
    sections: [
      {
        title: "Purpose and life-safety principle",
        paragraphs: [
          "The Academy's first priority in a fire or immediate campus emergency is the protection of life. Staff follow the approved emergency plan, alert the competent emergency service and move people away from danger; property protection and document recovery are secondary. No employee or student is expected to investigate a suspected fire before raising an alarm.",
          "The Principal and management maintain an evacuation plan suited to the buildings, occupancy, student ages and accessibility needs. Required fire approvals, inspections and equipment servicing are verified with the competent authority. This policy does not certify that a particular building or device is compliant; current certificates and inspection records must be maintained separately.",
        ],
      },
      {
        title: "Prevention and readiness",
        paragraphs: [
          "Exit routes, stairs, doors and access to firefighting equipment are kept clear during school hours. Electrical, kitchen, laboratory and storage risks are reviewed by the responsible staff and defects are reported promptly. Only trained and authorised persons handle equipment; students are not directed to fight a fire.",
          "The Academy displays the current evacuation plan, emergency contacts and assembly arrangements at appropriate locations. Staff know how to raise the alarm, direct students and communicate a headcount. Plans include visitors, contractors, students with mobility or sensory needs and people who may be in a separate block.",
        ],
        bulletItems: [
          "Keep exits and approach routes unobstructed.",
          "Report damaged alarms, extinguishers, wiring or emergency lighting immediately.",
          "Do not re-enter a building until the competent authority or incident lead confirms it is safe.",
        ],
      },
      {
        title: "Alarm, evacuation and accountability",
        paragraphs: [
          "When an alarm is raised, staff stop the activity, direct students to the designated safe route and use the nearest safe exit. Elevators are not used unless an approved emergency plan specifically provides otherwise. Teachers take the class register when safe and report missing or injured persons to the incident lead; they do not leave the assembly area to search.",
          "The incident lead contacts fire and emergency services, keeps access clear and shares verified information. A person needing assistance follows the pre-arranged evacuation support plan with a named staff role. If the usual route is blocked, staff use the identified alternative and do not send students through smoke, heat or an unknown area.",
        ],
        numberedItems: [
          "Raise the alarm and call emergency services.",
          "Evacuate calmly using the designated safe route.",
          "Assemble at the assigned location and account for students, staff and visitors.",
          "Report missing persons, injuries or hazards to the incident lead.",
        ],
      },
      {
        title: "Communication and emergency care",
        paragraphs: [
          "The school office or designated spokesperson communicates confirmed information to families through the approved channel once immediate response duties are underway. Messages should state the known facts, student collection arrangements and where families should wait; speculation, unverified casualty details and student identities are not shared publicly.",
          "A person with an injury receives first aid within the responder's training and emergency medical care where needed. Staff record the time, assistance and handover to responders. Students are supervised until formally released to an authorised adult under the Academy's collection procedure.",
        ],
      },
      {
        title: "Drills, training and accessibility",
        paragraphs: [
          "The Academy conducts evacuation practice at a frequency and in a manner consistent with applicable requirements and the building's emergency plan. Before a drill, staff are briefed on alarm signals, routes, assembly points and assistance arrangements. Afterward, the incident lead records evacuation time, attendance issues and any blocked route or communication gap.",
          "Training is age-appropriate and avoids creating unnecessary alarm. Staff responsible for a student requiring assistance agree a practical plan with the student and family where appropriate. A drill is adjusted if a student's disability or health condition makes the standard procedure unsafe, while maintaining a reliable route to safety.",
        ],
      },
      {
        title: "Records, incident review and authority access",
        paragraphs: [
          "The Academy maintains current fire approvals, equipment inspection records, drill logs, staff briefings and incident reports in the designated compliance register. A reported defect is assigned to a responsible person with a recorded follow-up; an unresolved critical hazard is escalated to management and the competent authority.",
          "After an incident, management preserves relevant records, cooperates with authorised responders and reviews the cause and response without speculating about liability. Families may raise a concern through the Grievance Redressal Policy after immediate safety is secured.",
        ],
      },
      {
        title: "Governance and annual review",
        paragraphs: [
          "The Principal coordinates school readiness and management provides resources for required maintenance, training and corrective work. The plan is reviewed when building use, room occupancy, access routes, student support needs or authority requirements change.",
          "The Academy compares its arrangements with the Disaster Management Policy, Medical Emergency and First Aid Policy and current fire directions. A review verifies that the evacuation map, emergency contacts and assembly procedures match the premises actually in use.",
        ],
      },
    ],
    references: [
      "National Building Code of India, 2016, as applicable to the building and occupancy.",
      "Disaster Management Act, 2005 and applicable fire-service requirements.",
      "CBSE safety and infrastructure directions, where applicable.",
    ],
    relatedPolicySlugs: [
      "disaster-management-policy",
      "first-aid-policy",
      "transport-policy",
      "laboratory-library-policy",
      "visitor-management-policy",
    ],
  },
  {
    slug: "disaster-management-policy",
    title: "Disaster Management Policy",
    description:
      "Preparedness, coordinated response and recovery arrangements for hazards affecting the school community.",
    sections: [
      {
        title: "Purpose and all-hazards planning",
        paragraphs: [
          "The Academy prepares for events that may interrupt safe school operations, including severe weather, earthquake, fire, flooding, structural damage, public-health emergencies and transport disruption. The plan prioritises life safety, clear decision-making and reliable communication, and is coordinated with the competent district and emergency authorities.",
          "Management maintains a site-specific plan based on the campus, local hazards, building approvals, student age groups and available emergency services. This policy sets the governance standard; the school must fill in and test the actual incident roles, contact numbers, routes, assembly locations and alternate learning arrangements before relying on them.",
        ],
      },
      {
        title: "Risk assessment and preparedness",
        paragraphs: [
          "The Principal and management review likely hazards, vulnerable locations, critical supplies and dependencies such as power, water, communications and transport. Staff report unsafe structures, blocked exits, unstable storage or other hazards through the school office so they can be assessed and assigned for correction.",
          "Preparedness includes current student and staff contact records, accessible evacuation routes, first-aid resources, emergency communications and arrangements for visitors and contractors. Sensitive contact lists are secured and available to the response roles that need them; they are not posted publicly.",
        ],
      },
      {
        title: "Activation, roles and command",
        paragraphs: [
          "Any person may raise an alarm when there is a credible immediate danger. The Principal or designated incident lead coordinates the school response when available; if that person is absent or involved in the incident, the management-approved alternate takes charge. Emergency services and competent authorities retain their statutory command and direction.",
          "Staff follow the incident lead's instructions where safe, supervise students and report changing conditions. No person should enter a hazardous area to retrieve property or independently issue conflicting instructions. A role assignment must be based on actual staff availability and training and is confirmed in the school's controlled emergency plan.",
        ],
      },
      {
        title: "Protective action and accountability",
        paragraphs: [
          "Depending on the hazard, the incident lead directs evacuation, shelter in place, temporary closure or another action consistent with authority advice. The school checks attendance at the designated safe location, identifies missing or injured people and communicates those facts to responders. Students are released only through an authorised handover plan.",
          "Students with mobility, sensory, medical or communication needs are included in preparedness and evacuation planning. Families may share information necessary for safe response through a confidential school channel. No student's need is disclosed to a wider group than the response requires.",
        ],
      },
      {
        title: "Communication and continuity",
        paragraphs: [
          "The Academy uses approved communication channels to give families timely, verified instructions about closure, collection, relocation or resumption. Messages identify the next update point and avoid speculation. If communication systems fail, the response plan identifies an alternate means that does not expose children to an unverified person or unsafe location.",
          "After an interruption, management assesses whether buildings, utilities, transport, staffing and student support are safe before resuming activity. Learning continuity may use an alternative schedule or delivery method for a limited period, with accessibility and privacy considered under the Digital Learning and Inclusive Education policies.",
        ],
      },
      {
        title: "Training, exercises and records",
        paragraphs: [
          "The school briefs staff and relevant contractors on the hazards, reporting route and actions assigned to their roles. Drills or table-top exercises are planned in a way that is appropriate to the hazard and student group, followed by a written review of what worked and which gaps require correction.",
          "Management keeps the approved plan, exercise notes, emergency contacts, training records and incident logs in a controlled location. The plan is available to relevant staff during an emergency and updated when a building, route, class group or key contact changes.",
        ],
      },
      {
        title: "Recovery, welfare and improvement",
        paragraphs: [
          "Following an emergency, the Academy checks the physical and emotional welfare of affected students and staff, arranges appropriate referrals and gives families verified information about support. Return to campus is based on safety clearance and the condition of essential services, not a desire to resume the timetable quickly.",
          "A post-incident review records decisions, authority directions, resource gaps and corrective actions. Management assigns an owner and follow-up date to each action and checks completion. The policy is reviewed at least annually and after a significant emergency or material change in local risk.",
        ],
      },
    ],
    references: [
      "Disaster Management Act, 2005 and directions of competent disaster-management authorities.",
      "National Building Code of India, 2016, where applicable to the premises.",
      "CBSE safety guidance and the National School Safety Policy framework, as applicable.",
    ],
    relatedPolicySlugs: [
      "fire-emergency-policy",
      "first-aid-policy",
      "transport-policy",
      "health-wellness-policy",
      "digital-learning-policy",
    ],
  },
  {
    slug: "first-aid-policy",
    title: "Medical Emergency & First Aid Policy",
    description:
      "A prompt, age-appropriate response to illness and injury while respecting student privacy and clinical boundaries.",
    sections: [
      {
        title: "Purpose and limits of school care",
        paragraphs: [
          "The Academy responds to illness and injury promptly, keeps students supervised and obtains professional medical help when the situation requires it. First aid is provided only within the responder's current training and the school's approved procedure; it is not diagnosis, prescription or a substitute for emergency medical care.",
          "The Principal maintains an operational plan that identifies the responsible staff roles, first-aid locations, emergency contacts and route for contacting a parent or guardian. This policy does not claim that a particular nurse, doctor or facility is available unless management has verified and published that information.",
        ],
      },
      {
        title: "Prevention and health information",
        paragraphs: [
          "Families are asked to provide current emergency contacts and information necessary to respond safely to a known condition, allergy or support need. The school stores health information confidentially and shares it only with staff who need it to supervise the student or respond to an emergency.",
          "The office checks first-aid supplies periodically, replaces expired or used items and records the check. Staff report hazards, unsafe equipment and recurring health concerns so that prevention can be considered alongside the immediate response.",
        ],
      },
      {
        title: "Immediate response and escalation",
        paragraphs: [
          "The first responder assesses immediate danger within their training, summons the designated school responder and calls emergency medical services when the condition appears serious, life-threatening or beyond the responder's competence. A student is not left alone while help is arranged; classmates are moved away discreetly where appropriate.",
          "A parent or guardian is contacted as soon as practicable, without delaying emergency care. If the usual contact cannot be reached, staff follow the approved escalation list and emergency plan. The school does not wait for family permission where urgent action is necessary to protect life or comply with law.",
        ],
        numberedItems: [
          "Make the area safe and call the trained responder.",
          "Seek emergency medical care when indicated.",
          "Notify the parent or guardian and arrange a safe handover.",
          "Record the event and complete a follow-up check.",
        ],
      },
      {
        title: "Medication and ongoing conditions",
        paragraphs: [
          "Medication is administered by school personnel only where an approved procedure, appropriate authorisation and a safe storage and recording arrangement are in place. Staff do not share medication, make dosage decisions or administer a treatment outside their training or the school's written authorisation.",
          "A family and the Academy may agree an individual support plan for a condition that affects participation or emergency response. The plan identifies practical steps, responsible staff roles and when professional help is required. It is reviewed when the student's needs or the school's operational arrangements change.",
        ],
      },
      {
        title: "Communication, privacy and safeguarding",
        paragraphs: [
          "Staff communicate health information privately with the family and relevant responders. A student's illness or injury is not discussed in a class group or used to stigmatise the child. In a serious incident, only verified information needed for care or collection is shared.",
          "An injury or health event that may involve abuse, neglect, bullying or unsafe supervision is also referred through the Child Protection, Anti-Bullying or Grievance procedures as appropriate. Medical treatment and statutory reporting are not delayed while the school considers discipline or liability.",
        ],
      },
      {
        title: "Incident records and family follow-up",
        paragraphs: [
          "The responder records the date, time, observed condition, first-aid steps, contacts made and handover to a parent, guardian or medical professional. The record distinguishes observation from diagnosis and is kept in a restricted file under the Academy's retention schedule.",
          "The school follows up on significant incidents to confirm that the family received the information, identify any equipment or supervision issue and decide whether an individual return-to-school adjustment is needed. A parent may request a correction to factual details or use the Grievance Redressal Policy.",
        ],
      },
      {
        title: "Training, audit and review",
        paragraphs: [
          "Management arranges first-aid training for designated staff and ensures that employees know how to summon help even if they are not trained responders. Training and supply checks are recorded, and deficiencies are escalated until corrected.",
          "The Principal reviews emergency response, parent communication and incident patterns periodically and after a serious event. The policy is checked against current CBSE safety directions, local emergency arrangements and the school's actual resources before any service or contact detail is published.",
        ],
      },
    ],
    references: [
      "CBSE safety guidance and Affiliation Bye-Laws, where applicable.",
      "Disaster Management Act, 2005 and applicable emergency directions.",
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable.",
      "Applicable public-health and child-protection requirements.",
    ],
    relatedPolicySlugs: [
      "health-wellness-policy",
      "child-protection-policy",
      "transport-policy",
      "fire-emergency-policy",
      "inclusive-education-policy",
    ],
  },
  {
    slug: "inclusive-education-policy",
    title: "Inclusive Education (CWSN) Policy",
    description:
      "Equitable participation, reasonable support and respectful treatment for students with diverse learning needs.",
    sections: [
      {
        title: "Purpose and inclusive commitment",
        paragraphs: [
          "The Academy aims to ensure that a student's disability or learning need does not become an automatic barrier to admission, participation, safety or dignity. Inclusive education requires attention to the learning environment, teaching practice, communication, assessment and access to school activities, rather than expecting a student to adapt without support.",
          "This policy applies to admission discussions, classroom teaching, campus access, transport, assessment, trips and digital learning. Support is planned with the student and family, taking account of the student's strengths, preferences, age and applicable legal entitlement. The policy does not promise a specific facility or specialist service unless the Academy has verified that it is available.",
        ],
      },
      {
        title: "Access, assessment and family consultation",
        paragraphs: [
          "A parent or guardian may share information about a student's access, communication, health or learning needs through a confidential channel. The Academy requests only information needed to plan support and does not make a diagnosis from an admission interaction or informal observation.",
          "The Principal or designated staff member discusses practical adjustments with the family and, where appropriate, the student. A professional report may help identify support but should not be used as the sole basis for excluding a learner. If an adjustment cannot immediately be made, the school explains the barrier, explores alternatives and records a review date.",
        ],
      },
      {
        title: "Teaching, participation and reasonable adjustments",
        paragraphs: [
          "Teachers use clear instructions, varied ways to participate and accessible learning materials where practicable. Adjustments may relate to seating, time, format, assistive tools, communication, movement, sensory conditions or the way instructions are presented. The appropriate support depends on the student's needs and the learning objective.",
          "Students are included in assemblies, co-curricular activities and school trips through advance planning. A safety assessment should identify supports and risks without relying on blanket assumptions about disability. The Academy consults the family where a proposed arrangement changes ordinary participation and considers a less restrictive alternative.",
        ],
      },
      {
        title: "Assessment and academic support",
        paragraphs: [
          "Assessment accommodations are considered under the current board or school examination rules and the student's documented needs. Teachers explain what support can be arranged, who approves it and what evidence is required. No staff member should promise an examination concession that has not been authorised by the competent board or school authority.",
          "Learning concerns are reviewed using work samples, classroom observation and family input rather than a single score. A support plan identifies practical teaching steps and a date for review. The aim is progress and participation, not a label or fixed ceiling on a student's learning.",
        ],
      },
      {
        title: "Roles, privacy and respectful language",
        paragraphs: [
          "The Principal coordinates school-level planning; teachers apply agreed classroom adjustments and report barriers; support staff follow the student's plan; and families share relevant updates and participate in review. Students are invited to express what helps them in a manner suited to their age and communication needs.",
          "Disability, assessment and health records are kept confidential and disclosed only to staff who need them to deliver support or protect safety. Students must not be mocked, segregated or described in stigmatizing terms. Concerns about discrimination or access may be raised through the Grievance Redressal Policy.",
        ],
      },
      {
        title: "Campus safety and individual support plans",
        paragraphs: [
          "Accessibility and emergency planning are reviewed for classrooms, toilets, routes, transport and assembly areas. Where a student's support need affects evacuation or medical response, the family and relevant staff agree practical steps and identify the roles responsible for carrying them out.",
          "An adjustment is reviewed when the student progresses to a new class, the environment changes or the student or family reports that it is not working. The Academy records the agreed action and avoids creating a plan that depends on a single staff member without a backup.",
        ],
      },
      {
        title: "Monitoring, training and improvement",
        paragraphs: [
          "Management reviews access concerns, participation and adjustment requests to identify barriers that affect more than one student. Aggregate review is used to improve practice and does not expose individual health or disability information.",
          "Staff receive guidance on inclusive communication, reasonable adjustment and referral routes. The Academy reviews this policy against current disability and education requirements and updates facilities and procedures as resources and competent-authority directions change.",
        ],
      },
    ],
    references: [
      "Rights of Persons with Disabilities Act, 2016 and applicable Rules.",
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable.",
      "National Education Policy 2020 and current CBSE inclusion and examination directions.",
    ],
    relatedPolicySlugs: [
      "admission-policy",
      "student-attendance-policy",
      "assessment-examination-policy",
      "homework-policy",
      "health-wellness-policy",
    ],
  },
  {
    slug: "it-acceptable-use-policy",
    title: "IT Acceptable Use Policy",
    description:
      "Safe, authorised and responsible use of Academy devices, accounts, networks and digital resources.",
    sections: [
      {
        title: "Purpose, scope and authorised access",
        paragraphs: [
          "Academy information systems support teaching, administration and communication. This policy applies to employees, students, contractors and visitors using school-owned devices, accounts, networks, platforms or data. Access is provided for an approved purpose and may be limited or withdrawn when a role, enrolment or safety requirement changes.",
          "Users must follow the law, the platform's age and safety requirements, and the instructions issued by the Academy. A school login is personal to its assigned user; sharing credentials or using another person's account removes accountability and may expose student information.",
        ],
      },
      {
        title: "Account, device and information security",
        paragraphs: [
          "Users protect passwords, lock unattended devices and report a lost device, suspicious sign-in or unexpected request for confidential information to the designated school contact. Staff use approved storage and sharing channels for student and employee records and do not move sensitive files to personal email, removable media or public services without authorisation.",
          "Software, apps, browser extensions and network equipment are installed or changed only by an authorised administrator. Users must not disable security controls, bypass access restrictions or attempt to view, change or remove information they are not authorised to handle.",
        ],
        bulletItems: [
          "Use only accounts and tools approved for the school task.",
          "Verify an unexpected request before opening an attachment or sharing a record.",
          "Report a suspected compromise promptly; do not conceal it or forward harmful material.",
        ],
      },
      {
        title: "Student use, online conduct and safeguarding",
        paragraphs: [
          "Students use digital tools for assigned learning and communicate respectfully. They must not impersonate another person, bully or threaten a peer, access age-inappropriate material, share another student's private information or post an image without permission. Staff supervise digital learning in a manner suited to student age and the task.",
          "A message, image or online interaction suggesting grooming, abuse, self-harm or an immediate threat is referred promptly under the Child Protection and POCSO procedures. Staff preserve only necessary information and do not investigate a child's device or circulate intimate content.",
        ],
      },
      {
        title: "Acceptable use and prohibited activity",
        paragraphs: [
          "School resources are used for educational and administrative work, reasonable accessibility support and other purposes expressly approved by management. Limited personal use, if permitted by a separate staff notice, must not interfere with work, create cost or compromise student privacy.",
        ],
        bulletItems: [
          "Do not introduce malware, disrupt a system or evade a security restriction.",
          "Do not access, copy or disclose records outside an assigned role.",
          "Do not use school systems for harassment, unlawful content or unauthorised commercial activity.",
          "Do not record or publish a class, meeting or student image without the required approval.",
        ],
      },
      {
        title: "Monitoring, privacy and incident response",
        paragraphs: [
          "The Academy may review system logs, access records and school-managed content when reasonably necessary for security, support, safeguarding or legal compliance. Monitoring must be proportionate, authorised and consistent with the Privacy and CCTV policies; users should not assume that a school-managed system is a private personal account.",
          "A suspected cyber incident is reported to the school office or designated IT contact, who preserves relevant logs, restricts affected access and escalates to management or a competent authority where required. Staff do not independently retaliate, publish technical details or delete evidence needed for a safe response.",
        ],
      },
      {
        title: "Responsibilities and consequences",
        paragraphs: [
          "Management assigns account and device administrators, approves platforms and ensures staff know the incident-reporting route. Teachers supervise student use and explain task-specific expectations. Users protect their credentials and promptly report accidental disclosure or misuse.",
          "A concern is reviewed fairly and proportionately, taking account of age, intent, impact, safety risk and any accessibility need. Student conduct is handled under the Student Discipline Policy; employee conduct follows the Staff Code and applicable service procedure. A suspected offence or child-safety matter is referred externally when law requires.",
        ],
      },
      {
        title: "Training, records and review",
        paragraphs: [
          "The Academy provides age-appropriate digital safety guidance and role-specific staff instruction on data handling, account protection and reporting. Approved platforms, administrators and access permissions are reviewed periodically, and unused accounts are removed through a controlled process.",
          "Management reviews this policy after a significant incident, technology change or legal update. The review checks that monitoring is disclosed, records are protected and the rules remain practical for classroom learning rather than relying on informal personal-device practices.",
        ],
      },
    ],
    references: [
      "Information Technology Act, 2000 and applicable rules.",
      "Digital Personal Data Protection Act, 2023, to the extent applicable and in force.",
      "CBSE cyber-safety directions and applicable child-protection requirements.",
    ],
    relatedPolicySlugs: [
      "privacy-policy",
      "digital-learning-policy",
      "cctv-privacy-policy",
      "child-protection-policy",
      "pocso-policy",
      "terms-and-conditions",
    ],
  },
  {
    slug: "cctv-privacy-policy",
    title: "CCTV & Privacy Policy",
    description:
      "Purpose-limited use, restricted access and careful handling of school CCTV recordings.",
    sections: [
      {
        title: "Purpose and limits of surveillance",
        paragraphs: [
          "The Academy may use CCTV in identified shared areas to support campus security, investigate a reported incident and protect people or property. Cameras are not a substitute for active supervision, and footage is not used as a general measure of student learning, staff productivity or family behaviour.",
          "Cameras must not be installed in toilets, changing rooms, medical examination spaces or other places where a person has a strong expectation of privacy. A camera's field of view is limited to the approved safety purpose; audio recording is not enabled unless management has documented a lawful, necessary basis and appropriate notice.",
        ],
      },
      {
        title: "Placement, notice and responsibility",
        paragraphs: [
          "Management approves camera locations, access roles, retention controls and signage before a system is put into use. Signage should be visible at relevant entry points and explain the safety purpose and a route to contact the Academy. Staff must not add a personal camera or reposition a school camera without approval.",
          "The Principal or designated system administrator maintains an inventory of cameras and records the reason for each location. A review considers student privacy, accessibility, blind spots relevant to safety and whether the same purpose can be achieved with less intrusive supervision.",
        ],
      },
      {
        title: "Access, viewing and disclosure",
        paragraphs: [
          "Live feeds and recordings are accessible only to named roles authorised by management. Viewing is limited to a defined security or incident purpose, logged with the date, viewer, reason and relevant time range. Staff must not use a personal phone to photograph a monitor or copy footage to an unapproved device.",
          "Footage may be disclosed to police, a court, a competent authority or another person where the law requires or permits it, after appropriate verification. A parent requesting a recording is not automatically entitled to footage containing other children; the Academy considers privacy, safeguarding and lawful process before responding.",
        ],
      },
      {
        title: "Retention, security and system failure",
        paragraphs: [
          "Recordings are retained only for a period approved by management that is proportionate to the security purpose and applicable law. Where an incident is reported, relevant footage may be secured separately for the period needed to address the matter or comply with a lawful request. This policy does not state an unverified number of retention days.",
          "The system is protected against unauthorised access, alteration and casual sharing. A camera outage, suspected access or disclosure is reported promptly to management and handled under the privacy and IT incident procedures. The Academy records repairs and verifies that restored coverage matches the approved field of view.",
        ],
      },
      {
        title: "Requests, complaints and safeguarding",
        paragraphs: [
          "A person may ask the school office about the use of CCTV or submit a privacy concern through the Grievance Redressal Policy. The Academy verifies identity and authority before discussing a recording and explains any lawful reason it cannot provide a copy.",
          "If footage may relate to abuse, a POCSO report or an immediate threat to a child, staff preserve relevant material and refer the matter to the competent authority without delay. An internal viewing does not replace statutory reporting, and staff do not question a child while reviewing a recording.",
        ],
      },
      {
        title: "Roles, audit and accountability",
        paragraphs: [
          "Management approves installation and access; the system administrator maintains the equipment and access log; the Principal oversees incident-related review. Every authorised viewer is responsible for confidentiality and must report misuse or a request that appears outside the approved purpose.",
          "Periodic checks confirm that cameras remain in approved locations, passwords and permissions are current, time stamps are reliable and old recordings are deleted under the schedule. Any exception is documented with its legal or safety reason and a review date.",
        ],
      },
      {
        title: "Review and communication",
        paragraphs: [
          "The Academy reviews this policy when the CCTV system changes, a privacy complaint reveals a concern or applicable data-protection rules change. The review considers whether continued camera use is necessary, whether notice is clear and whether the retention period remains proportionate.",
          "CCTV safeguards operate alongside child protection, visitor management, IT acceptable use and privacy procedures. The school does not describe CCTV as continuous protection or promise that every incident will be captured.",
        ],
      },
    ],
    references: [
      "Digital Personal Data Protection Act, 2023, to the extent applicable and in force.",
      "Information Technology Act, 2000 and applicable information-security rules.",
      "Protection of Children from Sexual Offences Act, 2012, where footage relates to a child-safety concern.",
    ],
    relatedPolicySlugs: [
      "privacy-policy",
      "child-protection-policy",
      "pocso-policy",
      "visitor-management-policy",
      "it-acceptable-use-policy",
    ],
  },
  {
    slug: "laboratory-library-policy",
    title: "Laboratory & Library Safety Policy",
    description:
      "Supervision and safe access rules for practical learning, laboratory materials and library spaces.",
    sections: [
      {
        title: "Purpose and safe access",
        paragraphs: [
          "Laboratories and libraries are learning spaces with different risks and supervision needs. The Academy provides access only for an approved class, activity or borrowing purpose and keeps the rooms arranged so that exits, walkways and essential safety equipment remain accessible.",
          "The teacher or staff member in charge checks the room before use and does not proceed when a hazard, missing protective equipment or unsafe condition cannot be controlled. Students receive instructions suited to the activity and their age before handling equipment, materials or library resources.",
        ],
      },
      {
        title: "Laboratory supervision and equipment",
        paragraphs: [
          "A qualified or suitably instructed teacher remains responsible for a practical activity and sets the permitted apparatus, material quantities and protective steps. Students do not enter a laboratory, operate equipment or handle chemicals without the teacher's permission and supervision.",
          "Materials are labelled and stored in designated secure locations, and incompatible or hazardous items are managed under applicable safety instructions. The school maintains an inventory and checks equipment for defects. A damaged item is isolated and reported rather than returned to use because a lesson is underway.",
        ],
        bulletItems: [
          "Follow the teacher's demonstration and posted room instructions.",
          "Use protective equipment provided for the task and report a defect before starting.",
          "Do not eat, drink, taste or remove laboratory materials.",
          "Wash hands and leave the room in the condition directed by the teacher.",
        ],
      },
      {
        title: "Incident, exposure and emergency response",
        paragraphs: [
          "A spill, breakage, burn, exposure, injury or equipment failure is reported immediately to the teacher in charge. Students move away from the affected area and do not attempt cleanup or first aid beyond their training. The teacher follows the laboratory emergency procedure and seeks medical or fire-service assistance when required.",
          "The incident is recorded, the affected space remains closed until it is safe and the Principal is notified. Where an event suggests negligence, a child-safety issue or a statutory report, the relevant policy and competent authority route applies in addition to the laboratory record.",
        ],
      },
      {
        title: "Library use and collection care",
        paragraphs: [
          "Students use library areas for reading, research and approved study. Walkways and emergency exits remain clear; books and equipment are returned to their assigned locations; and food, drink or devices are managed under the librarian's posted rules to protect collections and other learners.",
          "Borrowing periods, renewal rules and charges, if any, are published by the school and applied consistently. Staff support accessible formats and reasonable assistance where practicable. A damaged or missing item is reported promptly so the matter can be reviewed without public embarrassment.",
        ],
      },
      {
        title: "Student conduct, inclusion and supervision",
        paragraphs: [
          "Students follow instructions, use materials for the activity assigned and respect the safety and concentration of others. A conduct concern is handled through the Student Discipline Policy; no student is asked to use unsafe equipment or accept a hazardous task as a punishment.",
          "The Academy considers accessibility, language and medical needs when planning a practical activity or library task. Adjustments are discussed with the student and family and must preserve safety without unnecessarily excluding the learner from participation.",
        ],
      },
      {
        title: "Records and responsibilities",
        paragraphs: [
          "The teacher in charge maintains relevant practical instructions, equipment checks and incident reports. The librarian manages access and circulation records. Management ensures that safety instructions, storage arrangements, inspection intervals and emergency contacts are approved and current.",
          "Records identify the date, location, hazard and corrective action without collecting unrelated student information. Access is restricted to staff responsible for safety, facilities, teaching or a lawful review.",
        ],
      },
      {
        title: "Training, audit and policy review",
        paragraphs: [
          "Staff receive instruction on room-specific hazards, protective equipment and emergency steps before being assigned responsibility. Students receive a briefing at the start of a practical session and whenever a new apparatus or process is introduced.",
          "Management reviews laboratory and library arrangements periodically and after an incident, equipment change or applicable authority direction. This policy is coordinated with Fire and Emergency, First Aid, IT Acceptable Use and Waste Management procedures.",
        ],
      },
    ],
    references: [
      "CBSE curriculum and safety directions applicable to the relevant laboratory activity.",
      "Environment (Protection) Act, 1986 and applicable rules for regulated materials and waste.",
      "National Building Code of India, 2016, where applicable to room and fire safety.",
    ],
    relatedPolicySlugs: [
      "fire-emergency-policy",
      "first-aid-policy",
      "disaster-management-policy",
      "waste-management-policy",
      "it-acceptable-use-policy",
    ],
  },
  {
    slug: "waste-management-policy",
    title: "Environmental & Waste Management Policy",
    description:
      "Practical campus standards for cleanliness, waste segregation, responsible disposal and environmental learning.",
    sections: [
      {
        title: "Purpose and environmental responsibility",
        paragraphs: [
          "The Academy maintains a clean and healthy campus and uses school operations to build practical respect for shared resources. Environmental responsibility includes preventing avoidable waste, keeping learning and play areas sanitary, handling materials safely and using authorised disposal arrangements.",
          "This policy describes the school's operating standard and does not claim a certification, measured environmental outcome or municipal approval. Management confirms the local collection, recycling and disposal arrangements actually available to the campus before publishing specific service claims.",
        ],
      },
      {
        title: "Segregation and day-to-day collection",
        paragraphs: [
          "Waste is separated at the point of generation into the categories supported by the school's approved collection system. Clearly marked bins are placed where students and staff can use them safely, emptied on a planned schedule and kept away from food preparation, drinking water and emergency routes.",
          "Teachers and facilities staff explain the sorting rules and check common areas for overflow, contamination or unsafe handling. Students may take part in age-appropriate environmental activities but are not assigned hazardous waste, sharp objects or unsupervised cleaning duties.",
        ],
        bulletItems: [
          "Keep wet, dry and other locally designated streams separate as instructed.",
          "Do not place broken glass, chemicals, batteries or electronic waste in ordinary classroom bins.",
          "Report overflowing bins, pests, spills or unsafe storage to the facilities contact.",
        ],
      },
      {
        title: "Hazardous, electronic and special waste",
        paragraphs: [
          "Laboratory chemicals, batteries, lamps, electronic equipment, sanitary waste and other regulated materials require handling appropriate to their nature and applicable rules. The responsible staff member labels and secures such material and arranges transfer only through an authorised service or collection channel where required.",
          "Staff do not mix chemical residues, pour unknown substances into a drain or dismantle electronic devices for informal reuse. If a spill or exposure occurs, they isolate the area, contact the trained responder and follow the Laboratory Safety and First Aid procedures.",
        ],
      },
      {
        title: "Water, energy and campus cleanliness",
        paragraphs: [
          "The Academy maintains fixtures and equipment to reduce avoidable leaks, energy use and unnecessary material consumption. A defect is reported to facilities staff and tracked until repaired. Any conservation activity must preserve safe drinking water, adequate sanitation, ventilation and student comfort.",
          "Cleaning chemicals are stored and used by trained staff according to the product instructions and applicable safety procedure. Students are kept away from wet floors, maintenance work and chemical handling until the area is safe for normal use.",
        ],
      },
      {
        title: "Responsibilities and student participation",
        paragraphs: [
          "Management approves disposal arrangements and provides suitable bins and storage; facilities staff manage collection and cleaning; laboratory staff control regulated materials; and teachers explain age-appropriate sorting expectations. Contractors are informed of the waste streams and campus safety boundaries relevant to their work.",
          "Students may contribute through supervised clean-campus activities, reuse projects and learning about resource conservation. Participation is educational and inclusive; no student is singled out or assigned work that is unsafe, degrading or outside the school's supervision plan.",
        ],
      },
      {
        title: "Monitoring and incident reporting",
        paragraphs: [
          "The facilities contact checks collection points, storage conditions, contractor handovers and recurring cleanliness concerns. Where records are required, the Academy retains collection receipts or transfer documentation for regulated waste and follows the applicable retention schedule.",
          "A spill, unsafe disposal or repeated contamination is reported promptly to the Principal or facilities lead. The response identifies the immediate hazard, safe cleanup responsibility and corrective measure. A health or chemical incident is escalated under the First Aid, Laboratory and Emergency policies.",
        ],
      },
      {
        title: "Review and continuing improvement",
        paragraphs: [
          "Management reviews the policy when campus operations, local collection services or environmental rules change and after an audit identifies a recurring problem. The school considers whether instructions and bin locations are understandable and whether waste is reaching the intended destination.",
          "Environmental learning is linked to ordinary classroom and campus activity without unsupported claims about impact. The Academy updates public information only when it can verify the practice described.",
        ],
      },
    ],
    references: [
      "Environment (Protection) Act, 1986 and applicable environmental rules.",
      "Applicable solid-waste, plastic-waste, e-waste and hazardous-waste management rules.",
      "Local authority requirements for sanitation, collection and disposal.",
    ],
    relatedPolicySlugs: [
      "laboratory-library-policy",
      "health-wellness-policy",
      "fire-emergency-policy",
      "disaster-management-policy",
    ],
  },
  {
    slug: "visitor-management-policy",
    title: "Visitor Management Policy",
    description:
      "Controlled, welcoming access to campus with clear supervision and child-protection boundaries.",
    sections: [
      {
        title: "Purpose and entry standard",
        paragraphs: [
          "The Academy welcomes parents, service providers and authorised guests while maintaining a secure learning environment. Every visitor follows the school's entry procedure so staff can know who is on campus, the purpose of the visit and the person responsible for receiving them.",
          "A visitor does not have unrestricted access to classrooms, student records, transport areas or staff workspaces. Entry may be limited, redirected or refused when identity cannot be verified, the visit is unauthorised or a safety concern requires it. Any restriction is applied respectfully and recorded when material.",
        ],
      },
      {
        title: "Registration, identity and authorisation",
        paragraphs: [
          "Visitors report to the designated reception or gate, state their purpose and provide identification or contact details as required by the approved school procedure. The office confirms the visit with the host before granting access and records arrival and departure in the visitor register.",
          "A visitor badge or escort is used where the Academy's access plan requires it. Contractors and vendors receive site instructions and remain within the work area assigned to them. Deliveries are handled through the designated point so a courier does not enter student areas unnecessarily.",
        ],
      },
      {
        title: "Student contact and safeguarding",
        paragraphs: [
          "Visitors do not meet, photograph, interview or remove a student unless the school has verified the appropriate authorisation and arranged supervision. A parent or guardian meeting a child during school hours follows the office's identity and handover procedure; staff do not rely on a child's verbal recognition alone where an adult handover is required.",
          "Any person behaving in a way that causes a child-safety concern is escorted to a safe area where practicable and reported promptly to the Principal or safeguarding lead. A suspected offence or immediate threat is referred to the competent authority under the Child Protection and POCSO procedures.",
        ],
      },
      {
        title: "Privacy, photography and records",
        paragraphs: [
          "Visitor information is collected only for access control, safety and the stated visit. The register is stored securely and retained for the period approved under the school's record schedule and applicable law. Staff do not leave it open to other visitors or use it for unrelated communications.",
          "Photography, audio or video recording on campus requires prior school approval and any necessary permission from people who may be identifiable. A visitor must not post images or identifying details of students online without lawful authority and the required consent.",
        ],
      },
      {
        title: "Conduct, safety instructions and emergencies",
        paragraphs: [
          "Visitors follow staff directions, campus safety notices and restrictions on smoking, weapons, disruptive conduct and access to hazardous areas. A disagreement about a school decision is addressed through the office or Grievance Redressal Policy, not by confronting a student or interrupting a class.",
          "During an emergency, visitors follow the staff member's evacuation or shelter instruction and report to the designated assembly area. Reception records or the visitor badge support accountability where available; emergency responders' directions take priority.",
        ],
      },
      {
        title: "Roles, exceptions and escalation",
        paragraphs: [
          "The reception or gate staff verify and record entry, the host supervises the visit, and the Principal or management approves exceptions. A person who cannot provide a standard form of identification may be considered through an alternate verification process, but access is not granted solely on an unverified claim.",
          "An urgent safeguarding report is not delayed because a visitor has not completed routine registration. Staff first address safety, then record the relevant details and inform the appropriate authority. A visitor who disputes an access decision may contact management after the immediate risk has been assessed.",
        ],
      },
      {
        title: "Training, monitoring and review",
        paragraphs: [
          "Staff who manage entry receive guidance on respectful identity checks, student handover, privacy and emergency response. Management periodically reviews visitor records and incidents to identify access gaps without retaining data longer than needed.",
          "This policy is coordinated with child protection, CCTV, transport, privacy and fire procedures. The school updates visitor contacts and access arrangements whenever the campus layout or responsible staff roles change.",
        ],
      },
    ],
    references: [
      "CBSE Affiliation Bye-Laws and applicable school-safety directions.",
      "Protection of Children from Sexual Offences Act, 2012.",
      "Digital Personal Data Protection Act, 2023, to the extent applicable and in force.",
    ],
    relatedPolicySlugs: [
      "child-protection-policy",
      "pocso-policy",
      "cctv-privacy-policy",
      "privacy-policy",
      "fire-emergency-policy",
      "transport-policy",
    ],
  },
  {
    slug: "homework-policy",
    title: "Homework Policy",
    description:
      "Purposeful, age-appropriate work that extends learning without creating avoidable barriers to student wellbeing.",
    sections: [
      {
        title: "Purpose and learning principles",
        paragraphs: [
          "Homework is assigned when it has a clear learning purpose: practice, reading, preparation, reflection or completion of work begun in class. It should strengthen independence and give teachers useful information about understanding, not operate as a punishment or a substitute for teaching.",
          "Teachers consider the age and stage of the class, the time already spent in structured learning, the nature of the task and students' differing access to quiet space, devices, materials and adult help. A task should be possible without a parent completing it or purchasing an unannounced resource.",
        ],
      },
      {
        title: "Planning and communication",
        paragraphs: [
          "Each task includes a concise instruction, expected outcome, available materials and the date it is due. Teachers coordinate major assignments across subjects where practicable so that workload remains manageable. Longer projects are divided into stages and explained early enough for students to plan.",
          "The school communicates homework through the approved class channel and gives a route for a family to ask for clarification. Students who miss instruction receive essential context before being held responsible for work they could not reasonably understand.",
        ],
      },
      {
        title: "Equity, inclusion and exceptions",
        paragraphs: [
          "A student should not be disadvantaged because of disability, illness, family emergency, limited internet access or lack of a particular household resource. Teachers provide an accessible alternative or a reasonable adjustment where needed and avoid requiring a student to disclose sensitive circumstances to classmates.",
          "Families may inform the class teacher when the planned workload is consistently unmanageable or a student needs additional time. The teacher considers the student's circumstances, learning objective and any support plan before agreeing a practical adjustment. This is coordinated with the Inclusive Education and Attendance policies.",
        ],
      },
      {
        title: "Feedback, completion and academic honesty",
        paragraphs: [
          "Teachers review homework for learning and provide feedback proportionate to the task. Repeated non-completion prompts a private conversation to identify whether the student misunderstood the task, lacked time or materials, or needs additional support; it does not automatically trigger a disciplinary penalty.",
          "Students are expected to submit work that reflects their own effort and to acknowledge help or permitted sources. Parents may encourage and clarify routines but should not complete the work. Use of digital tools or generative assistance is governed by the teacher's instructions and the Digital Learning and IT Acceptable Use policies.",
        ],
      },
      {
        title: "Reading, projects and digital tasks",
        paragraphs: [
          "Reading and practical tasks are designed with the student's age, safety and available resources in mind. No homework requires a child to travel alone, handle a hazardous item, post personal information publicly or use an unapproved online service.",
          "Where a task uses a device or internet connection, the teacher provides a non-digital route when practicable and explains how the student's work will be submitted. Screenshots, recordings or images of other students are not requested unless an authorised school activity and appropriate permissions are in place.",
        ],
      },
      {
        title: "Roles and concerns",
        paragraphs: [
          "Teachers plan and coordinate tasks; the Principal reviews recurring workload concerns; students complete work to the best of their ability and ask for help; families provide a reasonable study routine without being expected to teach the curriculum. Management supports staff in aligning tasks with the curriculum and student wellbeing.",
          "A family may raise a concern with the class teacher and then the Principal if it remains unresolved. The Academy reviews patterns across classes rather than treating every concern as an isolated complaint.",
        ],
      },
      {
        title: "Monitoring and review",
        paragraphs: [
          "The school periodically reviews task volume, completion patterns, student feedback and accessibility concerns to determine whether homework is improving learning. Review focuses on the design of the task, not public comparison of individual students or families.",
          "This policy is reviewed with the Attendance, Inclusive Education, Assessment and Digital Learning policies and current education directions. Any grade-specific workload guidance issued by a competent authority takes precedence over a general school practice.",
        ],
      },
    ],
    references: [
      "National Education Policy 2020 and current curriculum guidance.",
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable.",
      "CBSE curriculum directions, where applicable to the relevant class.",
    ],
    relatedPolicySlugs: [
      "inclusive-education-policy",
      "student-attendance-policy",
      "assessment-examination-policy",
      "digital-learning-policy",
      "it-acceptable-use-policy",
    ],
  },
  {
    slug: "assessment-examination-policy",
    title: "Assessment & Examination Policy",
    description:
      "Fair planning, administration and review of school assessments and examinations.",
    sections: [
      {
        title: "Purpose, validity and published expectations",
        paragraphs: [
          "Assessment helps teachers understand what students know, how they are progressing and where instruction or support should change. The Academy uses a range of appropriate evidence rather than treating one test as the complete measure of a student's learning or potential.",
          "The school communicates the applicable assessment pattern, schedule, syllabus coverage, marking approach and permitted materials in advance. Board examination rules apply when relevant and take precedence over a local classroom practice. This policy does not promise a board registration, examination concession or result outcome.",
        ],
      },
      {
        title: "Planning and assessment design",
        paragraphs: [
          "Teachers align assessment tasks with taught learning objectives and use a format suitable for the subject, class and student age. Instructions, time, materials and criteria are made clear. The Principal or academic lead reviews schedules to reduce avoidable clashes and ensure students have reasonable notice.",
          "Assessment evidence may include written work, projects, oral responses, practical performance or other approved methods. Tasks are designed to measure learning rather than access to private tutoring, expensive materials or household technology.",
        ],
      },
      {
        title: "Fair administration and academic integrity",
        paragraphs: [
          "The school provides a calm, supervised setting and applies the same stated rules to students in comparable circumstances. Invigilators explain permitted materials, manage suspected irregularities discreetly and record relevant observations rather than making a public accusation during an examination.",
          "Students submit their own work and follow the teacher's stated rules for collaboration, sources and digital assistance. A suspected copying or other integrity concern is reviewed fairly, with the student given an age-appropriate opportunity to respond before a consequence is considered.",
        ],
      },
      {
        title: "Accommodation, absence and missed work",
        paragraphs: [
          "Reasonable assessment accommodations are considered under current school and board rules and the student's documented support needs. The responsible staff member tells the family what is available and what approval or evidence is required; staff must not promise a concession that a competent authority has not approved.",
          "When illness, emergency or another authorised circumstance prevents attendance, the teacher explains whether a rescheduled assessment, alternative evidence or other arrangement is permitted. A missed assessment is not automatically treated as a zero without considering the governing rules and circumstances.",
        ],
      },
      {
        title: "Marking, feedback and correction",
        paragraphs: [
          "Teachers apply the communicated criteria consistently and record marks in the authorised system. Feedback identifies what the student has understood and the next learning step. A clerical error or missing mark is corrected through a traceable process that retains the original entry and reason for amendment.",
          "Results are communicated privately to the student and parent or guardian. Comparisons, rankings or display of individual marks are not used in a way that humiliates a learner or exposes personal educational information.",
        ],
      },
      {
        title: "Review requests and examination concerns",
        paragraphs: [
          "A student or parent may request clarification of a mark or report a procedural concern through the class teacher or school office within the timeframe communicated for that assessment. The reviewer checks the answer, rubric and recorded entry, and explains any correction or the reason a mark remains unchanged.",
          "Suspected examination misconduct, paper security breach or serious irregularity is referred to the Principal and, where applicable, the competent board or authority. The school preserves relevant material and avoids making public statements before the authorised review is complete.",
        ],
      },
      {
        title: "Records, monitoring and review",
        paragraphs: [
          "Assessment papers, mark records, accommodations and review decisions are held securely and retained under the approved academic-record schedule. Access is limited to staff with a teaching, examination, safeguarding or lawful administrative role.",
          "The academic lead reviews assessment outcomes and student feedback to identify curriculum gaps, inconsistent marking or accessibility barriers. The policy is updated when CBSE or other competent-authority rules change and is coordinated with Homework, Attendance and Inclusive Education procedures.",
        ],
      },
    ],
    references: [
      "National Education Policy 2020 and current curriculum and assessment guidance.",
      "CBSE examination bye-laws and circulars, where applicable to the class and examination.",
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable.",
      "Rights of Persons with Disabilities Act, 2016 and applicable examination accommodations.",
    ],
    relatedPolicySlugs: [
      "admission-policy",
      "student-attendance-policy",
      "inclusive-education-policy",
      "homework-policy",
      "grievance-redressal-policy",
    ],
  },
  {
    slug: "uniform-policy",
    title: "Uniform Policy",
    description:
      "A clear and respectful uniform standard that supports school identity, safety and student participation.",
    sections: [
      {
        title: "Purpose and published uniform",
        paragraphs: [
          "The Academy's uniform identifies students during school activities and supports practical, orderly participation. Management publishes the current uniform by class and season, including any required footwear or activity clothing, before families are expected to purchase it.",
          "The school does not use this policy to create unannounced costs or to claim that one style fits every student's health, disability, faith or safety needs. Changes to the uniform are communicated with a reasonable transition plan and an explanation of the items required.",
        ],
      },
      {
        title: "Availability, affordability and transition",
        paragraphs: [
          "Families receive the approved specification and a route to ask about sizing, availability or an alternative supplier where permitted. If a uniform item is temporarily unavailable or a family faces difficulty obtaining it, the school considers a practical interim arrangement rather than excluding the student from learning.",
          "The Academy reviews whether the design and purchasing arrangements impose avoidable cost or access barriers. No vendor relationship or school mark may be presented as a requirement unless management has approved it and the information is current.",
        ],
      },
      {
        title: "Inclusion, accommodation and personal dignity",
        paragraphs: [
          "A student or parent may request an adjustment for disability, medical need, sensory comfort, religious observance or another relevant circumstance. The Principal considers the request privately with the family and identifies an option that respects the student's dignity while meeting legitimate safety and activity requirements.",
          "Staff address uniform concerns discreetly and use neutral language. A student's body, identity, family resources or personal circumstances must not become a subject of public comment. The school does not impose a uniform requirement in a manner that conflicts with applicable law or an authorised accommodation.",
        ],
      },
      {
        title: "Safety, activities and exceptions",
        paragraphs: [
          "Uniform items used in laboratories, physical education, transport or outdoor activities must be suitable for the task and any protective equipment required. A teacher may direct a safe alternative for a particular activity, explaining the reason and providing a reasonable option where practicable.",
          "Temporary exceptions may be approved for a medical condition, repair, supply issue or other reasonable circumstance. The exception is recorded only when necessary and shared only with staff who need to know; it is not treated as a discipline issue by default.",
        ],
      },
      {
        title: "Responsibilities and response to concerns",
        paragraphs: [
          "Management approves the specification and procurement information; the office communicates updates; staff apply the rule consistently; and families support the student in following the published standard when possible. A student is invited to explain a difficulty before staff decide that a requirement has been disregarded.",
          "Where a concern persists, the class teacher refers it to the Principal. Any response is proportionate and must not humiliate a student or deny an education entitlement. A family may seek review under the Grievance Redressal Policy.",
        ],
      },
      {
        title: "Communication and records",
        paragraphs: [
          "Uniform details, permitted alternatives and activity-specific requirements are communicated through official school channels and updated when approved changes take effect. Staff do not rely on an old photograph, informal parent message or unapproved vendor notice as the authoritative specification.",
          "Individual accommodation requests are handled as confidential student information. The Academy retains only the record needed to implement an agreed adjustment and reviews it when the student's needs or the uniform change.",
        ],
      },
      {
        title: "Review and related policies",
        paragraphs: [
          "Management reviews the uniform standard periodically with student safety, accessibility, climate and affordability in mind. Any revision is considered in consultation with relevant staff and communicated with a practical transition period.",
          "Uniform requirements operate alongside the Inclusive Education, Student Discipline, Health and Wellness and Transport Safety policies. A uniform rule does not override a statutory accommodation or safety requirement.",
        ],
      },
    ],
    references: [
      "Applicable education and equality requirements, including the Rights of Persons with Disabilities Act, 2016.",
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable.",
      "Current school safety and activity-specific directions.",
    ],
    relatedPolicySlugs: [
      "inclusive-education-policy",
      "student-discipline-policy",
      "health-wellness-policy",
      "transport-policy",
      "grievance-redressal-policy",
    ],
  },
  {
    slug: "digital-learning-policy",
    title: "Digital Learning Policy",
    description:
      "Safe, accessible and purposeful use of digital platforms in teaching, learning and school communication.",
    sections: [
      {
        title: "Purpose and learning design",
        paragraphs: [
          "Digital tools are used when they support a clear learning or communication purpose and are appropriate for the student's age and context. They complement teacher guidance and accessible classroom practice; they do not automatically replace in-person support, printed material or a student's right to participate.",
          "Teachers select an approved platform, explain the task and provide a realistic route to access materials. Online activity should not require unnecessary personal accounts, public posting or paid household services. Management reviews platform choice and contractual terms before student information is uploaded.",
        ],
      },
      {
        title: "Access, accessibility and continuity",
        paragraphs: [
          "The school considers device availability, connectivity, disability access, language and home circumstances when assigning digital work. A student who cannot connect should have a reasonable alternative or support route, and the lack of a personal device should not be treated as misconduct.",
          "Learning materials use clear instructions and accessible formats where practicable. Teachers identify who students can contact for help and how to submit work if a platform is unavailable. During a prolonged disruption, the Principal communicates the approved continuity arrangement and its expected review point.",
        ],
      },
      {
        title: "Student conduct and safeguarding online",
        paragraphs: [
          "Students participate respectfully, protect their own account details and do not record, copy, alter or distribute another person's image, voice, work or private information without authority. Teachers set expectations for chat, camera use and collaboration before a live session begins.",
          "A suspected grooming attempt, sexual image, threat, bullying or disclosure of self-harm is reported immediately through the Child Protection, POCSO or Anti-Bullying procedure as appropriate. Staff do not ask students to forward intimate content or handle a suspected offence solely as a platform rule violation.",
        ],
      },
      {
        title: "Teacher practice, recording and materials",
        paragraphs: [
          "Teachers use approved accounts and share links only with the intended class. A session is not recorded by default; recording requires an authorised educational or safeguarding purpose, appropriate notice and a defined access and retention arrangement. Students are not pressured to display private areas of their home.",
          "Third-party learning materials are used with appropriate permission and attribution. A teacher checks that content is suitable for the age group and does not direct students to an unapproved public forum that exposes their identity or contact details.",
        ],
      },
      {
        title: "Privacy, platform security and incidents",
        paragraphs: [
          "The Academy minimises the student information shared with a platform, restricts access to assigned staff and follows its Privacy and IT Acceptable Use policies. Families are told what platform is used and where to raise a privacy or access concern.",
          "A lost account, exposed link, unauthorised recording or suspected platform breach is reported promptly to the designated school contact. Management limits further access, preserves relevant records and makes any legally required notification. Staff do not delete or publicly repost material before the incident is assessed.",
        ],
      },
      {
        title: "Assessment, homework and family support",
        paragraphs: [
          "Digital assignments and assessments follow the same fairness, feedback and accommodation principles as other school work. Teachers explain whether collaboration or digital assistance is permitted and how students can request an alternative where a device or access barrier exists.",
          "Families support safe use and provide relevant access information but are not expected to supervise every interaction or teach the lesson in place of staff. A concern about workload, screen access or a student's wellbeing is referred to the teacher or Principal for a practical review.",
        ],
      },
      {
        title: "Training, monitoring and review",
        paragraphs: [
          "Staff and students receive age-appropriate guidance on digital citizenship, privacy, security and reporting. Management maintains an inventory of approved platforms and reviews who can access classes, records and recordings.",
          "The Academy evaluates whether digital tools improve access and learning without creating new barriers. This policy is reviewed when systems, legal requirements or child-safety guidance change and is coordinated with homework, assessment, IT, privacy and inclusive education procedures.",
        ],
      },
    ],
    references: [
      "National Education Policy 2020 and current digital-learning guidance.",
      "Digital Personal Data Protection Act, 2023, to the extent applicable and in force.",
      "Information Technology Act, 2000 and applicable rules.",
      "Protection of Children from Sexual Offences Act, 2012, where applicable to online conduct.",
    ],
    relatedPolicySlugs: [
      "it-acceptable-use-policy",
      "privacy-policy",
      "child-protection-policy",
      "pocso-policy",
      "homework-policy",
      "assessment-examination-policy",
      "inclusive-education-policy",
    ],
  },
  {
    slug: "health-wellness-policy",
    title: "Health & Wellness Policy",
    description:
      "A whole-school approach to student wellbeing, hygiene, early support and safe referral.",
    sections: [
      {
        title: "Purpose and wellbeing approach",
        paragraphs: [
          "The Academy promotes physical, emotional and social wellbeing as conditions for learning. Health support is respectful, age-appropriate and non-stigmatising; staff notice a concern, listen and connect the student with an appropriate adult rather than attempting a diagnosis.",
          "This policy covers everyday hygiene, safe drinking-water and sanitation practices, wellbeing support and referral when a student or staff member may need help. It does not replace professional medical advice, emergency services or a statutory safeguarding response.",
        ],
      },
      {
        title: "Healthy and safe school environment",
        paragraphs: [
          "Management maintains clean learning areas, access to drinking water and sanitary facilities, adequate ventilation and a process for reporting hazards. Staff reinforce hand hygiene, safe food practices and respectful care of shared spaces without shaming a student for a health or personal-care need.",
          "A health or sanitation concern is reported to the office or facilities lead and assigned for follow-up. If a condition creates an immediate risk, staff restrict access to the affected area and contact the appropriate responder before normal use resumes.",
        ],
      },
      {
        title: "Student support and early concerns",
        paragraphs: [
          "A student may approach a trusted teacher, the Principal or another designated staff member about a physical or emotional concern. The adult listens calmly, checks immediate safety and explains what support or referral is possible. Staff do not promise absolute confidentiality when protection or a lawful report requires sharing.",
          "Where a concern affects attendance, participation or learning, the school works with the family to consider a proportionate support plan. The plan identifies a responsible contact and review point, and shares personal details only with staff who need them to provide support.",
        ],
      },
      {
        title: "Illness, injury and medical referral",
        paragraphs: [
          "Staff follow the Medical Emergency and First Aid Policy for injury, sudden illness or urgent symptoms. First aid is provided only within the responder's training and a parent or guardian is contacted as soon as practicable without delaying emergency care.",
          "The Academy does not prescribe medication or make clinical decisions outside its authority. Any agreed medication or health-support arrangement must be documented through the approved procedure, stored safely and reviewed when the student's needs or responsible staff change.",
        ],
      },
      {
        title: "Mental wellbeing, inclusion and protection",
        paragraphs: [
          "Staff respond to distress, withdrawal, repeated absence or changes in participation with a private, non-judgmental conversation and an appropriate referral. A student experiencing bullying, discrimination, abuse or an unsafe home or school situation is referred through the relevant safeguarding procedure; a wellness conversation is not a substitute for protection.",
          "Students with disabilities or ongoing health needs are supported through consultation and reasonable adjustments. Their condition is not used to exclude them from ordinary school life where safe participation can be arranged. Families are invited to share information relevant to support, not to justify a student's worth or place in the school.",
        ],
      },
      {
        title: "Roles, family communication and privacy",
        paragraphs: [
          "The Principal oversees the wellbeing framework, teachers observe and refer concerns, trained responders follow their role-specific procedures and families provide current emergency information. Staff do not share a student's health details with classmates, parent groups or unauthorised personnel.",
          "Health records are kept securely, limited to a defined purpose and retained under the approved schedule. A family may ask how information is being used or request correction through the school office and Privacy Policy.",
        ],
      },
      {
        title: "Training, monitoring and review",
        paragraphs: [
          "The Academy provides staff guidance on recognising concerns, responding without stigma and knowing when to escalate. It reviews aggregate health, attendance and incident information to identify environmental or service issues while protecting individual privacy.",
          "Management reviews the policy with first-aid, inclusive education, child-protection, transport and emergency procedures. Any health campaign, screening or referral activity is communicated accurately and carried out only with the required authority, consent and professional support.",
        ],
      },
    ],
    references: [
      "Right of Children to Free and Compulsory Education Act, 2009, where applicable.",
      "Rights of Persons with Disabilities Act, 2016 and applicable Rules.",
      "CBSE health, hygiene and school-safety guidance, where applicable.",
      "Applicable public-health and child-protection requirements.",
    ],
    relatedPolicySlugs: [
      "first-aid-policy",
      "inclusive-education-policy",
      "student-attendance-policy",
      "child-protection-policy",
      "transport-policy",
      "waste-management-policy",
    ],
  },
]

export const legalPolicies = policyDefinitions

export const legalPages: DisclosureResource[] = policyDefinitions.map(
  ({ slug, title, description }) => ({
    title,
    description,
    href: `/legal/${slug}`,
    status: "available" as const,
  })
)

export function getLegalPolicyBySlug(slug: string) {
  return legalPolicies.find((policy) => policy.slug === slug)
}

export function getLegalPolicySections(policy: LegalPolicyDefinition) {
  const relatedLinks = policy.relatedPolicySlugs.map((slug) => {
    const relatedPolicy = getLegalPolicyBySlug(slug)

    if (!relatedPolicy) {
      throw new Error(
        `Policy "${policy.slug}" references missing policy "${slug}".`
      )
    }

    return {
      href: `/legal/${relatedPolicy.slug}`,
      label: relatedPolicy.title,
    }
  })

  return [
    ...policy.sections,
    {
      title: "Review, references and related policies",
      paragraphs: [
        "The Principal and school management are responsible for confirming that the procedures described here match approved school practice, current legal directions and the Academy's actual resources. Operational details such as named contacts, schedules, registers and emergency arrangements must be maintained through the appropriate controlled school documents.",
        "Management reviews this policy periodically and when a legal requirement, CBSE direction, campus arrangement or significant incident warrants a change. The school records approval and revision history internally. Nothing in this policy limits a right or duty established by applicable law or a direction of a competent authority.",
      ],
      bulletItems: policy.references,
      relatedLinks,
    },
  ]
}
