import { AxiosInstance } from "axios";

export async function loadFaculties(api: AxiosInstance) {
  return await api.get(`/open/available/faculties`);
}
