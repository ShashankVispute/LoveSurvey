import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface HealthMember {
  id: string;
  patientName: string;
  isOther: boolean;
  age: number | "";
  gender: string;
  healthIssueType: string;
  otherHealthIssue: string;
  hasAdditionalMorbidity: string;
  additionalMorbidityDetails: string;
}

export interface EducationMember {
  id: string;
  childName: string;
  isOther: boolean;
  age: number | "";
  gender: string;
  educationLevel: string;
  hasEducationalIssues: string;
  educationalIssues: string[];
  otherEducationalIssue: string;
}

export interface EmploymentMember {
  id: string;
  personName: string;
  isOther: boolean;
  age: number | "";
  gender: string;
  highestEducation: string;
  skills: string[];
  otherSkills: string;
  unemploymentReason: string;
  otherUnemploymentReason: string;
}

export interface SurveyData {
  // Step 1
  representativeName: string;
  mobileNumber: string;
  representativeAge: number | "";
  representativeGender: string;
  totalFamilyMembers: number | "";
  ayushmanCardStatus: string;
  ayushmanMembersCount: number | "";
  // Step 2
  hasHealthIssues: string;
  healthMembers: HealthMember[];
  // Step 3
  hasEducationIssues: string;
  educationMembers: EducationMember[];
  // Step 4
  employmentMembers: EmploymentMember[];
}

interface SurveyStore {
  currentStep: number;
  data: SurveyData;
  submitted: boolean;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateData: (partial: Partial<SurveyData>) => void;
  addHealthMember: () => void;
  removeHealthMember: (id: string) => void;
  updateHealthMember: (id: string, updates: Partial<HealthMember>) => void;
  addEducationMember: () => void;
  removeEducationMember: (id: string) => void;
  updateEducationMember: (id: string, updates: Partial<EducationMember>) => void;
  addEmploymentMember: () => void;
  removeEmploymentMember: (id: string) => void;
  updateEmploymentMember: (id: string, updates: Partial<EmploymentMember>) => void;
  setSubmitted: (v: boolean) => void;
  resetSurvey: () => void;
}

const createId = () => Math.random().toString(36).slice(2, 9);

const emptyHealthMember = (): HealthMember => ({
  id: createId(), patientName: "", isOther: false, age: "", gender: "",
  healthIssueType: "", otherHealthIssue: "", hasAdditionalMorbidity: "", additionalMorbidityDetails: "",
});

const emptyEducationMember = (): EducationMember => ({
  id: createId(), childName: "", isOther: false, age: "", gender: "",
  educationLevel: "", hasEducationalIssues: "", educationalIssues: [], otherEducationalIssue: "",
});

const emptyEmploymentMember = (): EmploymentMember => ({
  id: createId(), personName: "", isOther: false, age: "", gender: "",
  highestEducation: "", skills: [], otherSkills: "", unemploymentReason: "", otherUnemploymentReason: "",
});

const initialData: SurveyData = {
  representativeName: "", mobileNumber: "", representativeAge: "", representativeGender: "",
  totalFamilyMembers: "", ayushmanCardStatus: "", ayushmanMembersCount: "",
  hasHealthIssues: "", healthMembers: [],
  hasEducationIssues: "", educationMembers: [],
  employmentMembers: [],
};

export const useSurveyStore = create<SurveyStore>()(
  persist(
    (set) => ({
      currentStep: 0,
      data: { ...initialData },
      submitted: false,
      setStep: (step) => set({ currentStep: step }),
      nextStep: () => set((s) => ({ currentStep: Math.min(s.currentStep + 1, 3) })),
      prevStep: () => set((s) => ({ currentStep: Math.max(s.currentStep - 1, 0) })),
      updateData: (partial) => set((s) => ({ data: { ...s.data, ...partial } })),
      addHealthMember: () => set((s) => ({
        data: { ...s.data, healthMembers: [...s.data.healthMembers, emptyHealthMember()] },
      })),
      removeHealthMember: (id) => set((s) => ({
        data: { ...s.data, healthMembers: s.data.healthMembers.filter((m) => m.id !== id) },
      })),
      updateHealthMember: (id, updates) => set((s) => ({
        data: {
          ...s.data,
          healthMembers: s.data.healthMembers.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        },
      })),
      addEducationMember: () => set((s) => ({
        data: { ...s.data, educationMembers: [...s.data.educationMembers, emptyEducationMember()] },
      })),
      removeEducationMember: (id) => set((s) => ({
        data: { ...s.data, educationMembers: s.data.educationMembers.filter((m) => m.id !== id) },
      })),
      updateEducationMember: (id, updates) => set((s) => ({
        data: {
          ...s.data,
          educationMembers: s.data.educationMembers.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        },
      })),
      addEmploymentMember: () => set((s) => ({
        data: { ...s.data, employmentMembers: [...s.data.employmentMembers, emptyEmploymentMember()] },
      })),
      removeEmploymentMember: (id) => set((s) => ({
        data: { ...s.data, employmentMembers: s.data.employmentMembers.filter((m) => m.id !== id) },
      })),
      updateEmploymentMember: (id, updates) => set((s) => ({
        data: {
          ...s.data,
          employmentMembers: s.data.employmentMembers.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        },
      })),
      setSubmitted: (v) => set({ submitted: v }),
      resetSurvey: () => set({ currentStep: 0, data: { ...initialData }, submitted: false }),
    }),
    { name: "survey-draft" }
  )
);
