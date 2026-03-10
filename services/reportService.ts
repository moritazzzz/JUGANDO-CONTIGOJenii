import type { TherapistReport } from '../types';

const REPORTS_STORAGE_KEY = 'syllableAdventureTherapistReports';

export const saveReports = (reports: TherapistReport[]): void => {
  try {
    const reportsJson = JSON.stringify(reports);
    localStorage.setItem(REPORTS_STORAGE_KEY, reportsJson);
  } catch (error) {
    console.error("Could not save therapist reports to localStorage", error);
  }
};

export const loadReports = (): TherapistReport[] => {
  try {
    const reportsJson = localStorage.getItem(REPORTS_STORAGE_KEY);
    if (reportsJson === null) {
      return [];
    }
    return JSON.parse(reportsJson);
  } catch (error) {
    console.error("Could not load therapist reports from localStorage", error);
    return [];
  }
};
