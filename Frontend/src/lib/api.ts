import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.response.use(
  (r) => r,
  (e) => {
    const msg = e.response?.data?.message || e.message || "Request failed";
    return Promise.reject(new Error(msg));
  }
);

export const authApi = {
  login: (username: string, password: string) =>
    api.post<{ token: string; user: { id: string; username: string; assignedVillages: string[] } }>("/auth/login", {
      username,
      password,
    }),
};

export const surveysApi = {
  create: (data: object) => api.post("/surveys", data),
};
