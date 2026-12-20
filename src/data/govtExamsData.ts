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
    driveFolderHint: "nextsem.ca@gmail.com / IBPS / PO",
  },
  {
    id: "ibps-clerk",
    name: "IBPS Clerk (CRP CSA)",
    category: "IBPS Clerk",
    conductingBody: "Institute of Banking Personnel Selection",
    officialUrl: "https://www.ibps.in",
    driveFolderHint: "nextsem.ca@gmail.com / IBPS / Clerk",
  },
  {
    id: "ibps-rrb",
    name: "IBPS RRB Officer Scale-I & Office Assistant",
    category: "IBPS RRB",
    conductingBody: "Institute of Banking Personnel Selection",
    officialUrl: "https://www.ibps.in",
    driveFolderHint: "nextsem.ca@gmail.com / IBPS / RRB",
  },
  {
    id: "sbi-po-clerk",
    name: "SBI PO & SBI Clerk (Junior Associate)",
    category: "SBI PO/Clerk",
    conductingBody: "State Bank of India",
    officialUrl: "https://sbi.co.in/web/careers",
    driveFolderHint: "nextsem.ca@gmail.com / IBPS / SBI",
  },
  {
    id: "rbi-assistant",
    name: "RBI Assistant & Grade B",
    category: "RBI",
    conductingBody: "Reserve Bank of India",
    officialUrl: "https://opportunities.rbi.org.in",
    driveFolderHint: "nextsem.ca@gmail.com / IBPS / RBI",
  },
];

export const INITIAL_GOVT_RESOURCES: GovtResourceItem[] = [
  {
    id: "ibps-po-syl-2026",
    examId: "ibps-po",
    examName: "IBPS PO / MT (CRP PO)",
    category: "IBPS PO",
    type: "syllabus",
    title: "IBPS PO Prelims & Mains Complete Syllabus (Quant, Reasoning, English, GA)",
    yearOrCycle: "2026 Cycle",
    language: "Bilingual",
    pdfUrl: "https://www.ibps.in",
    officialPortalUrl: "https://www.ibps.in",
    notes: "Upload IBPS PO PDF to nextsem.ca@gmail.com Google Drive and update link here.",
  },
  {
    id: "ibps-ca-editorial",
    examId: "ibps-po",
    examName: "IBPS PO / MT (CRP PO)",
    category: "IBPS PO",
    type: "notes",
    title: "Banking Awareness & Daily Editorial OneNote Worksheets",
    yearOrCycle: "Daily 2026",
    language: "English",
    pdfUrl: "https://worksheet.nextsem.online/?class=ca",
    officialPortalUrl: "https://worksheet.nextsem.online/?class=ca",
    notes: "Daily 08:00 AM Editorial & Current Affairs practice.",
  },
];
