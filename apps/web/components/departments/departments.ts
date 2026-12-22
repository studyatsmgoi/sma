export type FacultyMember = {
  name: string
  designation: string
  subject: string
  image: string
  seniority: number
}

export type FacultyWithRole = FacultyMember & {
  role: "Head of Department" | "Faculty"
}

export type Department = {
  slug: string
  name: string
  shortDescription: string
  overview: string
  icon:
    | "math"
    | "science"
    | "flask"
    | "book"
    | "globe"
    | "monitor"
    | "palette"
    | "sport"
    | "child"
    | "heart"
    | "commerce"
    | "library"
  focusAreas: string[]
  facilities: string[]
  faculty: FacultyMember[]
}

export const departments: Department[] = [
  {
    slug: "mathematics",
    name: "Mathematics",
    shortDescription:
      "Building numerical confidence, reasoning, and problem-solving skills.",
    overview:
      "The Mathematics department focuses on concept clarity, regular practice, and step-by-step problem solving. Students are guided to understand ideas fully before applying them in board-style and everyday situations.",
    icon: "math",
    focusAreas: [
      "Concept clarity",
      "Problem solving",
      "Logical reasoning",
      "Board examination readiness",
    ],
    facilities: [
      "Guided practice sessions",
      "Step-by-step worked examples",
      "Regular revision and assessment",
    ],
    faculty: [
      {
        name: "Shrawan Kumar",
        designation: "PRT",
        subject: "Mathematics & Physics",
        image: "/faculty/shrawan-kumar.jpg",
        seniority: 3,
      },
      {
        name: "Anshuman Singh",
        designation: "TGT",
        subject: "Mathematics & Physics",
        image: "/faculty/anshuman-singh-mathematics.jpg",
        seniority: 1,
      },
      {
        name: "Harsh Tiwari",
        designation: "TGT (Mathematics)",
        subject: "Mathematics & Physics",
        image: "/faculty/harsh-tiwari.jpg",
        seniority: 1,
      },
    ],
  },
  {
    slug: "physics",
    name: "Physics",
    shortDescription:
      "Helping students understand natural phenomena through concepts and practical learning.",
    overview:
      "The Physics department emphasises clear explanations, observation, and practical understanding. Students learn to connect textbook concepts with the world around them through demonstrations and guided activities.",
    icon: "science",
    focusAreas: [
      "Core concepts",
      "Practical understanding",
      "Scientific reasoning",
      "Observation skills",
    ],
    facilities: [
      "Demonstration-based teaching",
      "Practical activities",
      "Guided revision",
    ],
    faculty: [
      {
        name: "Deepak Kumar",
        designation: "TGT (Science)",
        subject: "Physics & Chemistry",
        image: "/faculty/deepak-kumar.jpg",
        seniority: 2,
      },
    ],
  },
  {
    slug: "chemistry",
    name: "Chemistry",
    shortDescription:
      "Encouraging safe, curious, and concept-based learning in chemical sciences.",
    overview:
      "The Chemistry department focuses on conceptual understanding, careful observation, and safe learning practices. Students are guided to relate chemical ideas to real-life applications with clarity and confidence.",
    icon: "flask",
    focusAreas: [
      "Concept-based learning",
      "Laboratory safety",
      "Scientific inquiry",
      "Real-life applications",
    ],
    facilities: [
      "Guided practical sessions",
      "Safety-first learning",
      "Regular concept revision",
    ],
    faculty: [
      {
        name: "Jyoti Singh",
        designation: "Principal",
        subject: "Chemistry",
        image: "/faculty/jyoti-singh.jpg",
        seniority: 7,
      },
      {
        name: "Shivam Kumar",
        designation: "TGT (Mathematics)",
        subject: "Chemistry, Physics & Mathematics",
        image: "/faculty/shivam-kumar.jpg",
        seniority: 1,
      },
    ],
  },
  {
    slug: "english",
    name: "English",
    shortDescription:
      "Strengthening reading, writing, and confident communication.",
    overview:
      "The English department supports students in reading, writing, speaking, and listening with confidence. Learning focuses on clear expression, language accuracy, and practical communication skills.",
    icon: "book",
    focusAreas: [
      "Reading and writing",
      "Communication skills",
      "Grammar and vocabulary",
      "Confident expression",
    ],
    facilities: [
      "Reading activities",
      "Language practice",
      "Classroom discussion",
    ],
    faculty: [
      {
        name: "Anshuman Singh",
        designation: "TGT (English)",
        subject: "English & Political Science",
        image: "/faculty/anshuman-singh-english.jpg",
        seniority: 2,
      },
    ],
  },
  {
    slug: "hindi",
    name: "Hindi",
    shortDescription:
      "Building strong language skills and appreciation for Hindi literature.",
    overview:
      "The Hindi department nurtures reading, writing, and expression with clarity and respect for the language. Students develop confidence through regular practice, recitation, and meaningful classroom learning.",
    icon: "book",
    focusAreas: [
      "Reading and writing",
      "Expression",
      "Grammar",
      "Literature appreciation",
    ],
    facilities: [
      "Reading and recitation activities",
      "Language practice",
      "Classroom learning support",
    ],
    faculty: [
      {
        name: "Anupriya Verma",
        designation: "TGT (Hindi)",
        subject: "Hindi & Geography",
        image: "/faculty/anupriya-verma.jpg",
        seniority: 3,
      },
    ],
  },
  {
    slug: "social-science",
    name: "Social Science",
    shortDescription:
      "Helping students understand society, history, and responsible citizenship.",
    overview:
      "The Social Science department encourages students to understand people, places, and the past with perspective. Classroom learning connects history, political science, and civic life to the wider world.",
    icon: "globe",
    focusAreas: [
      "History",
      "Political science",
      "Civic awareness",
      "Responsible citizenship",
    ],
    facilities: [
      "Discussion-based learning",
      "Map and visual support",
      "Project activities",
    ],
    faculty: [
      {
        name: "Ankit Kumar Mishra",
        designation: "PRT",
        subject: "Ancient History & Political Science",
        image: "/faculty/ankit-kumar-mishra.jpg",
        seniority: 3,
      },
      {
        name: "Sunil Yadav",
        designation: "TGT (Social Science)",
        subject: "Political Science",
        image: "/faculty/sunil-yadav.jpg",
        seniority: 2,
      },
    ],
  },
  {
    slug: "computer-science",
    name: "Computer Science",
    shortDescription:
      "Building digital confidence and practical computer skills.",
    overview:
      "The Computer Science department introduces students to essential digital skills and responsible technology use. Learning is practical, age-appropriate, and focused on confidence with modern tools.",
    icon: "monitor",
    focusAreas: [
      "Digital literacy",
      "Practical computer skills",
      "Responsible technology use",
      "Logical thinking",
    ],
    facilities: [
      "Computer lab support",
      "Hands-on practice",
      "Guided digital learning",
    ],
    faculty: [
      {
        name: "Prashant Chandra",
        designation: "Computer Teacher",
        subject: "Computer Science",
        image: "/faculty/prashant-chandra.jpg",
        seniority: 2,
      },
    ],
  },
  {
    slug: "arts",
    name: "Arts",
    shortDescription:
      "Encouraging creativity, expression, and confidence through art and music.",
    overview:
      "The Arts department gives students space to explore creativity and express ideas with confidence. Activities support imagination, focus, appreciation of music, and joy in learning.",
    icon: "palette",
    focusAreas: [
      "Creative expression",
      "Visual arts",
      "Indian music",
      "Confidence through creativity",
    ],
    facilities: [
      "Art activities",
      "Music practice",
      "Student displays and performances",
    ],
    faculty: [
      {
        name: "Sunita Yadav",
        designation: "Art Teacher",
        subject: "Art & Creative Education",
        image: "/faculty/sunita-yadav.jpg",
        seniority: 1,
      },
      {
        name: "Anjali Yadav",
        designation: "Music Teacher",
        subject: "Indian Music",
        image: "/faculty/anjali-yadav.jpg",
        seniority: 1,
      },
    ],
  },
  {
    slug: "physical-education",
    name: "Physical Education",
    shortDescription:
      "Promoting fitness, teamwork, and healthy habits through sports.",
    overview:
      "The Physical Education department supports students' physical wellbeing, teamwork, and discipline. Through regular activity and sports, students build healthy habits and confidence.",
    icon: "sport",
    focusAreas: [
      "Fitness and wellbeing",
      "Teamwork",
      "Discipline",
      "Sportsmanship",
    ],
    facilities: [
      "Outdoor play area",
      "Sports activities",
      "Group games and drills",
    ],
    faculty: [
      {
        name: "Akash Singh",
        designation: "PTI",
        subject: "Physical Education",
        image: "/faculty/akash-singh-pti.jpg",
        seniority: 1,
      },
    ],
  },
  {
    slug: "early-childhood-education",
    name: "Early Childhood Education",
    shortDescription:
      "A caring start that supports curiosity, language, and everyday learning.",
    overview:
      "The Early Childhood Education department focuses on a warm, structured beginning for younger learners. Activities support language, early numeracy, observation, and confident participation.",
    icon: "child",
    focusAreas: [
      "Early learning",
      "Language development",
      "Environmental studies",
      "Confident participation",
    ],
    facilities: [
      "Activity-based learning",
      "Nursery and kindergarten support",
      "Play-based classroom routines",
    ],
    faculty: [
      {
        name: "Mansi Singh",
        designation: "NTT",
        subject: "English, Geography & Early Learning",
        image: "/faculty/mansi-singh.jpg",
        seniority: 2,
      },
      {
        name: "Anuradha Shukla",
        designation: "NTT",
        subject: "Physics, Mathematics & EVS",
        image: "/faculty/anuradha-shukla.jpg",
        seniority: 2,
      },
    ],
  },
  {
    slug: "primary-education",
    name: "Primary Education",
    shortDescription:
      "Strong foundations and steady support across the primary classes.",
    overview:
      "The Primary Education department helps students build strong learning habits with patient guidance and structured classroom support. Teachers work together to make the early school experience steady, welcoming, and confident.",
    icon: "child",
    focusAreas: [
      "Foundational learning",
      "Classroom routines",
      "Student support",
      "Steady academic progress",
    ],
    facilities: [
      "Primary classroom support",
      "Activity-based teaching",
      "Regular guidance and review",
    ],
    faculty: [
      {
        name: "Pinki Singh",
        designation: "Academic Incharge",
        subject: "Primary Education",
        image: "/faculty/pinki-singh.jpg",
        seniority: 4,
      },
      {
        name: "Rustam Ali",
        designation: "PRT",
        subject: "General Studies",
        image: "/faculty/rustam-ali.jpg",
        seniority: 2,
      },
      {
        name: "Pammi",
        designation: "Assistant Teacher",
        subject: "Primary Education",
        image: "/faculty/pammi.jpg",
        seniority: 0,
      },
      {
        name: "Shweta Singh",
        designation: "Assistant Teacher",
        subject: "Primary Education",
        image: "/faculty/shweta-singh.jpg",
        seniority: 0,
      },
      {
        name: "Archana Srivastava",
        designation: "Assistant Teacher",
        subject: "Primary Education",
        image: "/faculty/archana-srivastava.jpg",
        seniority: 0,
      },
    ],
  },
  {
    slug: "commerce",
    name: "Commerce",
    shortDescription:
      "Introducing students to commerce concepts with practical clarity.",
    overview:
      "The Commerce department helps students understand core business and commerce ideas through clear explanations and relevant examples. Learning is supported with patience and individual guidance.",
    icon: "commerce",
    focusAreas: [
      "Commerce fundamentals",
      "Business awareness",
      "Practical examples",
      "Individual guidance",
    ],
    facilities: [
      "Concept-based teaching",
      "Guided examples",
      "Regular revision",
    ],
    faculty: [
      {
        name: "Hina Habib Khan",
        designation: "Special Educator",
        subject: "Commerce & Special Education",
        image: "/faculty/hina-habib-khan.jpg",
        seniority: 3,
      },
    ],
  },
  {
    slug: "student-support",
    name: "Student Support & Counselling",
    shortDescription:
      "Guidance that supports student wellbeing, focus, and confidence.",
    overview:
      "The Student Support and Counselling service helps students grow with confidence and emotional balance. Guidance is provided with care, discretion, and a focus on positive school adjustment.",
    icon: "heart",
    focusAreas: [
      "Student wellbeing",
      "Counselling support",
      "Positive school adjustment",
      "Confidence building",
    ],
    facilities: [
      "Individual guidance",
      "Supportive conversations",
      "Teacher-parent coordination",
    ],
    faculty: [
      {
        name: "Shashi Pandey",
        designation: "Counsellor",
        subject: "Psychology & Counselling",
        image: "/faculty/shashi-pandey.jpg",
        seniority: 1,
      },
    ],
  },
  {
    slug: "library-services",
    name: "Library & Information Services",
    shortDescription:
      "Supporting reading habits, reference work, and independent learning.",
    overview:
      "The Library and Information Services area supports students and teachers with reading resources, reference guidance, and a quiet space for independent learning.",
    icon: "library",
    focusAreas: [
      "Reading habits",
      "Reference support",
      "Independent learning",
      "Resource guidance",
    ],
    facilities: [
      "Reading resources",
      "Reference support",
      "Quiet study space",
    ],
    faculty: [
      {
        name: "Hemlata Mishra",
        designation: "Librarian",
        subject: "Library & Information Services",
        image: "/faculty/hemlata-mishra.jpg",
        seniority: 1,
      },
    ],
  },
]

export function getDepartmentBySlug(slug: string) {
  return departments.find((department) => department.slug === slug)
}

export function getFacultyWithRoles(
  department: Department
): FacultyWithRole[] {
  return [...department.faculty]
    .sort((a, b) => b.seniority - a.seniority)
    .map((member, index) => ({
      ...member,
      role: index === 0 ? "Head of Department" : "Faculty",
    }))
}
