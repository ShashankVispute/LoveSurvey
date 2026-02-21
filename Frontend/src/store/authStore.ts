import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authApi } from "@/lib/api";

export interface Surveyor {
  id: string;
  name: string;
  phone: string;
  assignedVillages: string[];
}

interface AuthStore {
  isLoggedIn: boolean;
  surveyor: Surveyor | null;
  token: string | null;
  selectedVillage: string | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  selectVillage: (village: string) => void;
  clearVillage: () => void;
}

const DEMO_SURVEYOR: Surveyor = {
  id: "demo",
  name: "Demo Surveyor",
  phone: "9876543210",
  assignedVillages: ["Wadgaon", "Kothrud", "Baner", "Pashan"],
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      isLoggedIn: false,
      surveyor: null,
      token: null,
      selectedVillage: null,
      login: async (username, password) => {
        try {
          const { data } = await authApi.login(username, password);
          const surveyor: Surveyor = {
            id: data.user.id,
            name: data.user.username,
            phone: data.user.username,
            assignedVillages: data.user.assignedVillages || [],
          };
          set({ isLoggedIn: true, surveyor, token: data.token, selectedVillage: null });
          return true;
        } catch {
          if (username === "9876543210" && password === "1234") {
            set({ isLoggedIn: true, surveyor: DEMO_SURVEYOR, token: null, selectedVillage: null });
            return true;
          }
          return false;
        }
      },
      logout: () => set({ isLoggedIn: false, surveyor: null, token: null, selectedVillage: null }),
      selectVillage: (village) => set({ selectedVillage: village }),
      clearVillage: () => set({ selectedVillage: null }),
    }),
    { name: "surveyor-auth" }
  )
);
