import type { WorkloadLine, Report } from '../types';
const DRAFT_KEY = 'meterline:draft:v1';
const REPORTS_KEY = 'meterline:reports:v1';
export function saveDraft(lines: WorkloadLine[]) { localStorage.setItem(DRAFT_KEY, JSON.stringify(lines)); }
export function loadDraft(): WorkloadLine[] | null {
  try { const raw=localStorage.getItem(DRAFT_KEY); return raw ? JSON.parse(raw) as WorkloadLine[] : null; } catch { return null; }
}
export function saveReport(report: Report) {
  const reports=loadReports(); reports[report.id]=report; localStorage.setItem(REPORTS_KEY,JSON.stringify(reports));
}
export function loadReports(): Record<string,Report> {
  try { return JSON.parse(localStorage.getItem(REPORTS_KEY) || '{}') as Record<string,Report>; } catch { return {}; }
}
