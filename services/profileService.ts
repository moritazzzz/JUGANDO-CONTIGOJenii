import { UserProfile } from '../types';

const PROFILES_STORAGE_KEY = 'syllableAdventureUserProfiles';

export const saveProfiles = (profiles: UserProfile[]): void => {
  try {
    const profilesJson = JSON.stringify(profiles);
    localStorage.setItem(PROFILES_STORAGE_KEY, profilesJson);
  } catch (error) {
    console.error("Could not save profiles to localStorage", error);
  }
};

export const loadProfiles = (): UserProfile[] => {
  try {
    const profilesJson = localStorage.getItem(PROFILES_STORAGE_KEY);
    if (profilesJson === null) {
      return [];
    }
    return JSON.parse(profilesJson);
  } catch (error) {
    console.error("Could not load profiles from localStorage", error);
    return [];
  }
};
