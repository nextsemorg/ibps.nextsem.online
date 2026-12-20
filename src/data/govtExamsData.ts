export type ResourceType = "syllabus" | "advertisement" | "pyq" | "notes";

export interface GovtResourceItem {
  id: string;
  examId: string;
  examName: string;
  category: "IBPS PO" | "IBPS Clerk" | "IBPS RRB" | "SBI PO/Clerk" | "RBI";
  type: ResourceType;
  title: string;
  yearOrCycle: string;
  language: "English" | "Hindi" | "Bilingual";
  pdfUrl: string;
  officialPortalUrl?: string;
  notes?: string;
}

export interface GovtExamMeta {
  id: string;
  name: string;
  category: GovtResourceItem["category"];
  conductingBody: string;
  officialUrl: string;
  driveFolderHint: string;
}

export const GOVT_EXAMS: GovtExamMeta[] = [
  {
    id: "ibps-po",
    name: "IBPS PO / MT (CRP PO)",
    category: "IBPS PO",
    conductingBody: "Institute of Banking Personnel Selection",
    officialUrl: "https://www.ibps.in",
    driveFolderHint: "nextsem.ca@gmail.com / IBPS_by_NextSem / 03_PYQs / IBPS_PO",
  },
  {
    id: "ibps-clerk",
    name: "IBPS Clerk (CRP CSA)",
    category: "IBPS Clerk",
    conductingBody: "Institute of Banking Personnel Selection",
    officialUrl: "https://www.ibps.in",
    driveFolderHint: "nextsem.ca@gmail.com / IBPS_by_NextSem / 03_PYQs / IBPS_Clerk",
  },
  {
    id: "ibps-rrb",
    name: "IBPS RRB Officer Scale-I & Office Assistant",
    category: "IBPS RRB",
    conductingBody: "Institute of Banking Personnel Selection",
    officialUrl: "https://www.ibps.in",
    driveFolderHint: "nextsem.ca@gmail.com / IBPS_by_NextSem / 03_PYQs / IBPS_RRB",
  },
  {
    id: "sbi-po-clerk",
    name: "SBI PO & SBI Clerk (Junior Associate)",
    category: "SBI PO/Clerk",
    conductingBody: "State Bank of India",
    officialUrl: "https://sbi.co.in/web/careers",
    driveFolderHint: "nextsem.ca@gmail.com / IBPS_by_NextSem / 03_PYQs / SBI_PO_Clerk",
  },
  {
    id: "rbi-assistant",
    name: "RBI Assistant & Grade B",
    category: "RBI",
    conductingBody: "Reserve Bank of India",
    officialUrl: "https://opportunities.rbi.org.in",
    driveFolderHint: "nextsem.ca@gmail.com / IBPS_by_NextSem / 03_PYQs / RBI",
  },
];

export const INITIAL_GOVT_RESOURCES: GovtResourceItem[] = [
  {
    id: "ibps-syllabus-drive",
    examId: "ibps-po",
    examName: "IBPS PO / MT (CRP PO)",
    category: "IBPS PO",
    type: "syllabus",
    title: "IBPS Syllabus Archive Folder (01_Syllabus)",
    yearOrCycle: "2026 Cycle",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1osu3SgzCZBeDV8vd-OSXhQJPmS5VSpek",
    officialPortalUrl: "https://www.ibps.in",
    notes: "Connected to nextsem.ca@gmail.com -> IBPS_by_NextSem / 01_Syllabus.",
  },
  {
    id: "ibps-adv-drive",
    examId: "ibps-clerk",
    examName: "IBPS Clerk (CRP CSA)",
    category: "IBPS Clerk",
    type: "advertisement",
    title: "IBPS / SBI Notifications & Advertisements Folder (02_Advertisements)",
    yearOrCycle: "2026 Cycle",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1Sfg2o1fkJvEHz9lrZAR2aN8pI89QFXRZ",
    officialPortalUrl: "https://www.ibps.in",
    notes: "Connected to nextsem.ca@gmail.com -> IBPS_by_NextSem / 02_Advertisements.",
  },
  {
    id: "ibps-pyq-drive",
    examId: "ibps-rrb",
    examName: "IBPS RRB Officer Scale-I & Office Assistant",
    category: "IBPS RRB",
    type: "pyq",
    title: "Banking PYQs Archive (PO, Clerk, RRB, SBI, RBI)",
    yearOrCycle: "PYQ Archive",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/15mtB-Ysbv6iLztAWdT_28hLkQ08576nY",
    officialPortalUrl: "https://www.ibps.in",
    notes: "Exam-wise PYQ subfolders inside IBPS_by_NextSem / 03_PYQs.",
  },
  {
    id: "ibps-notes-drive",
    examId: "sbi-po-clerk",
    examName: "SBI PO & SBI Clerk (Junior Associate)",
    category: "SBI PO/Clerk",
    type: "notes",
    title: "Banking Notes & Books Folder (04_Notes_Books)",
    yearOrCycle: "2026",
    language: "Bilingual",
    pdfUrl: "https://drive.google.com/drive/folders/1wbJronbOZpzKEsRAeHqaXbbgSr-rHwo3",
    officialPortalUrl: "https://sbi.co.in/web/careers",
    notes: "Connected to nextsem.ca@gmail.com -> IBPS_by_NextSem / 04_Notes_Books.",
  },
  {
    id: "ibps-ca-editorial",
    examId: "rbi-assistant",
    examName: "RBI Assistant & Grade B",
    category: "RBI",
    type: "notes",
    title: "Banking Awareness & Daily Editorial OneNote Worksheets",
    yearOrCycle: "Daily 2026",
    language: "English",
    pdfUrl: "https://worksheet.nextsem.online/?class=ca",
    officialPortalUrl: "https://worksheet.nextsem.online/?class=ca",
    notes: "Daily 08:00 AM Editorial & Current Affairs practice.",
  },
];
