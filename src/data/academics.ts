export type CompetencyDomain =
  | "Practical Labs & SIWES"
  | "AI, Computing & Software"
  | "Communications & Enterprise"
  | "Core Electrical & Electronics"
  | "Thermofluids & Materials"
  | "Math, Physics & Modeling";

export interface CourseRecord {
  code: string;
  title: string;
  units: number;
  score: number;
  grade: "A" | "B" | "C" | "D" | "E" | "F";
  points: number;
  domain: CompetencyDomain;
}

export interface SemesterRecord {
  id: string;
  shortLabel: string;
  level: string;
  semester: string;
  session: string;
  gpa: number;
  cgpa: number;
  units: number;
  totalPoints: number;
  imageSrc: string;
  courses: CourseRecord[];
}

export const ACADEMIC_SEMESTERS: SemesterRecord[] = [
  {
    id: "100L-S1",
    shortLabel: "100L S1",
    level: "100 Level",
    semester: "1st Semester",
    session: "2023/2024",
    gpa: 4.17,
    cgpa: 4.17,
    units: 18,
    totalPoints: 75,
    imageSrc: "/images/results/100L_Sem1.png",
    courses: [
      { code: "GST 111", title: "Communication in English", units: 2, score: 66, grade: "B", points: 8, domain: "Communications & Enterprise" },
      { code: "MTH 101", title: "Elementary Mathematics I (Algebra & Trigonometry)", units: 2, score: 54, grade: "C", points: 6, domain: "Math, Physics & Modeling" },
      { code: "GET 101", title: "Engineer in Society", units: 1, score: 61, grade: "B", points: 4, domain: "Communications & Enterprise" },
      { code: "CHM 101", title: "General Chemistry I (Physical)", units: 3, score: 63, grade: "B", points: 12, domain: "Thermofluids & Materials" },
      { code: "PHY 101", title: "General Physics I (Mechanics)", units: 2, score: 65, grade: "B", points: 8, domain: "Math, Physics & Modeling" },
      { code: "PHY 102", title: "General Physics II (Behaviour of Matter)", units: 2, score: 66, grade: "B", points: 8, domain: "Math, Physics & Modeling" },
      { code: "CHM 107", title: "General Practical Chemistry I", units: 1, score: 66, grade: "B", points: 4, domain: "Practical Labs & SIWES" },
      { code: "PHY 107", title: "General Practical Physics I", units: 1, score: 79, grade: "A", points: 5, domain: "Practical Labs & SIWES" },
      { code: "PAU MEE 192", title: "Introduction to Christian Theology", units: 2, score: 72, grade: "A", points: 10, domain: "Communications & Enterprise" },
      { code: "EEE 102", title: "Introduction to Electrical and Electronic Engineering", units: 2, score: 72, grade: "A", points: 10, domain: "Core Electrical & Electronics" },
    ],
  },
  {
    id: "100L-S2",
    shortLabel: "100L S2",
    level: "100 Level",
    semester: "2nd Semester",
    session: "2023/2024",
    gpa: 2.74,
    cgpa: 3.43,
    units: 19,
    totalPoints: 52,
    imageSrc: "/images/results/100L_Sem2.png",
    courses: [
      { code: "MTH 102", title: "Elementary Mathematics II (Calculus)", units: 2, score: 55, grade: "C", points: 6, domain: "Math, Physics & Modeling" },
      { code: "MTH 103", title: "Elementary Mathematics III (Vectors, Geometry, Dynamics)", units: 2, score: 36, grade: "F", points: 0, domain: "Math, Physics & Modeling" },
      { code: "CHM 102", title: "General Chemistry II", units: 2, score: 51, grade: "C", points: 6, domain: "Thermofluids & Materials" },
      { code: "CHM 108", title: "General Practical Chemistry II", units: 1, score: 61, grade: "B", points: 4, domain: "Practical Labs & SIWES" },
      { code: "PHY 108", title: "General Practical Physics II", units: 1, score: 77, grade: "A", points: 5, domain: "Practical Labs & SIWES" },
      { code: "GET 102", title: "Engineering Graphics and Solid Modelling I", units: 2, score: 55, grade: "C", points: 6, domain: "Math, Physics & Modeling" },
      { code: "PAU-EEE 103", title: "General Physics III (Electricity and Magnetism)", units: 2, score: 64, grade: "B", points: 8, domain: "Core Electrical & Electronics" },
      { code: "PAU-EEE 104", title: "General Physics IV (Vibration, Waves and Optics)", units: 2, score: 55, grade: "C", points: 6, domain: "Math, Physics & Modeling" },
      { code: "GST 112", title: "Nigeria Peoples and Culture", units: 2, score: 68, grade: "B", points: 8, domain: "Communications & Enterprise" },
      { code: "PAU-EEE 112", title: "Probability for Engineers", units: 3, score: 41, grade: "E", points: 3, domain: "Math, Physics & Modeling" },
    ],
  },
  {
    id: "200L-S1",
    shortLabel: "200L S1",
    level: "200 Level",
    semester: "1st Semester",
    session: "2024/2025",
    gpa: 3.15,
    cgpa: 3.32,
    units: 26,
    totalPoints: 82,
    imageSrc: "/images/results/200L_Sem1.png",
    courses: [
      { code: "GET 201", title: "Applied Electricity I", units: 3, score: 45, grade: "D", points: 6, domain: "Core Electrical & Electronics" },
      { code: "GET 207", title: "Applied Mechanics I", units: 3, score: 55, grade: "C", points: 9, domain: "Math, Physics & Modeling" },
      { code: "GET 211", title: "Computing and Software Engineering", units: 3, score: 57, grade: "C", points: 9, domain: "AI, Computing & Software" },
      { code: "EEE 204", title: "Electrical Engineering Materials", units: 3, score: 62, grade: "B", points: 12, domain: "Core Electrical & Electronics" },
      { code: "GET 203", title: "Engineering Graphics and Solid Modeling II", units: 2, score: 46, grade: "D", points: 4, domain: "Math, Physics & Modeling" },
      { code: "GET 209", title: "Engineering Mathematics I", units: 3, score: 47, grade: "D", points: 6, domain: "Math, Physics & Modeling" },
      { code: "ENT 211", title: "Entrepreneurship and Innovation", units: 2, score: 74, grade: "A", points: 10, domain: "Communications & Enterprise" },
      { code: "GET 205", title: "Fundamentals of Fluid Mechanics", units: 3, score: 60, grade: "B", points: 12, domain: "Thermofluids & Materials" },
      { code: "GST 212", title: "Philosophy, Logic and Human Existence", units: 2, score: 63, grade: "B", points: 8, domain: "Communications & Enterprise" },
      { code: "PAU-EEE 292", title: "The Nature of Human Beings", units: 2, score: 56, grade: "C", points: 6, domain: "Communications & Enterprise" },
    ],
  },
  {
    id: "200L-S2",
    shortLabel: "200L S2",
    level: "200 Level",
    semester: "2nd Semester",
    session: "2024/2025",
    gpa: 3.84,
    cgpa: 3.44,
    units: 19,
    totalPoints: 73,
    imageSrc: "/images/results/200L_Sem2.png",
    courses: [
      { code: "MTH 103", title: "Elementary Mathematics III (Vectors, Geometry, Dynamics)", units: 2, score: 64, grade: "B", points: 8, domain: "Math, Physics & Modeling" },
      { code: "GET 210", title: "Engineering Mathematics II", units: 3, score: 56, grade: "C", points: 9, domain: "Math, Physics & Modeling" },
      { code: "GET 206", title: "Fundamentals of Thermodynamics", units: 3, score: 64, grade: "B", points: 12, domain: "Thermofluids & Materials" },
      { code: "GET 204", title: "Students Workshop Practice", units: 2, score: 65, grade: "B", points: 8, domain: "Practical Labs & SIWES" },
      { code: "EEE 202", title: "Applied Electricity II", units: 3, score: 50, grade: "C", points: 9, domain: "Core Electrical & Electronics" },
      { code: "GET 299", title: "SIWES I: Student Work Experience Scheme", units: 3, score: 66, grade: "B", points: 12, domain: "Practical Labs & SIWES" },
      { code: "PAU-EEE 208", title: "Strength of Materials", units: 3, score: 70, grade: "A", points: 15, domain: "Thermofluids & Materials" },
    ],
  },
  {
    id: "300L-S1",
    shortLabel: "300L S1",
    level: "300 Level",
    semester: "1st Semester",
    session: "2025/2026",
    gpa: 2.24,
    cgpa: 3.19,
    units: 21,
    totalPoints: 47,
    imageSrc: "/images/results/2025_2026_sem1.png",
    courses: [
      { code: "EEE 321", title: "Analogue Electronic Circuits I", units: 2, score: 53, grade: "C", points: 6, domain: "Core Electrical & Electronics" },
      { code: "EEE 311", title: "Electric Circuit Theory I", units: 2, score: 29, grade: "F", points: 0, domain: "Core Electrical & Electronics" },
      { code: "PAU-EEE 311", title: "Electromechanical Systems", units: 2, score: 42, grade: "E", points: 2, domain: "Core Electrical & Electronics" },
      { code: "GET 301", title: "Engineering Mathematics III", units: 3, score: 42, grade: "E", points: 3, domain: "Math, Physics & Modeling" },
      { code: "GET 305", title: "Engineering Statistics and Data Analytics", units: 3, score: 38, grade: "F", points: 0, domain: "Math, Physics & Modeling" },
      { code: "PAU-EEE 313", title: "Laboratory Practicals I", units: 2, score: 59, grade: "C", points: 6, domain: "Practical Labs & SIWES" },
      { code: "GST 312", title: "Peace and Conflict Resolutions", units: 2, score: 62, grade: "B", points: 8, domain: "Communications & Enterprise" },
      { code: "GET 306", title: "Renewable Energy Systems and Technology", units: 3, score: 62, grade: "B", points: 12, domain: "Thermofluids & Materials" },
      { code: "ENT 312", title: "Venture Creation", units: 2, score: 76, grade: "A", points: 10, domain: "Communications & Enterprise" },
    ],
  },
  {
    id: "300L-S2",
    shortLabel: "300L S2",
    level: "300 Level",
    semester: "2nd Semester",
    session: "2025/2026",
    gpa: 4.08,
    cgpa: 3.37,
    units: 25,
    totalPoints: 102,
    imageSrc: "/images/results/300L_Sem2.png",
    courses: [
      { code: "PAU-EEE 308", title: "Data Communications and Networks", units: 2, score: 75, grade: "A", points: 10, domain: "Core Electrical & Electronics" },
      { code: "EEE 322", title: "Digital Electronic Circuits", units: 2, score: 52, grade: "C", points: 6, domain: "Core Electrical & Electronics" },
      { code: "EEE 326", title: "Electric Circuit Theory II", units: 2, score: 51, grade: "C", points: 6, domain: "Core Electrical & Electronics" },
      { code: "PAU-EEE 310", title: "Electric Machines", units: 2, score: 48, grade: "D", points: 4, domain: "Core Electrical & Electronics" },
      { code: "EEE 324", title: "Electromagnetic Fields and Waves I", units: 2, score: 47, grade: "D", points: 4, domain: "Core Electrical & Electronics" },
      { code: "GET 302", title: "Engineering Mathematics IV", units: 3, score: 65, grade: "B", points: 12, domain: "Math, Physics & Modeling" },
      { code: "GET 307", title: "Introduction to AI, Machine Learning & Convergent Technologies", units: 3, score: 71, grade: "A", points: 15, domain: "AI, Computing & Software" },
      { code: "PAU-EEE 312", title: "Laboratory Practicals II (EEE)", units: 2, score: 70, grade: "A", points: 10, domain: "Practical Labs & SIWES" },
      { code: "GET 399", title: "SIWES II: Student Experience Work Scheme", units: 4, score: 72, grade: "A", points: 20, domain: "Practical Labs & SIWES" },
      { code: "GET 304", title: "Technical Writing and Communication", units: 3, score: 80, grade: "A", points: 15, domain: "Communications & Enterprise" },
    ],
  },
];

export const DOMAIN_ORDER: CompetencyDomain[] = [
  "Practical Labs & SIWES",
  "Communications & Enterprise",
  "AI, Computing & Software",
  "Thermofluids & Materials",
  "Core Electrical & Electronics",
  "Math, Physics & Modeling",
];

export interface DomainStat {
  domain: CompetencyDomain;
  weightedAverage: number;
  totalUnits: number;
  courseCount: number;
  distinctions: number;
  topCourse: { code: string; title: string; score: number };
}

export function computeDomainStats(semesters: SemesterRecord[]): DomainStat[] {
  const allCourses = semesters.flatMap((s) => s.courses);
  return DOMAIN_ORDER.map((domain) => {
    const courses = allCourses.filter((c) => c.domain === domain);
    const totalUnits = courses.reduce((sum, c) => sum + c.units, 0);
    const weightedSum = courses.reduce((sum, c) => sum + c.score * c.units, 0);
    const weightedAverage = totalUnits > 0 ? Math.round((weightedSum / totalUnits) * 10) / 10 : 0;
    const distinctions = courses.filter((c) => c.grade === "A").length;
    const sorted = [...courses].sort((a, b) => b.score - a.score);
    const top = sorted[0];

    return {
      domain,
      weightedAverage,
      totalUnits,
      courseCount: courses.length,
      distinctions,
      topCourse: {
        code: top?.code ?? "",
        title: top?.title ?? "",
        score: top?.score ?? 0,
      },
    };
  }).sort((a, b) => b.weightedAverage - a.weightedAverage);
}
