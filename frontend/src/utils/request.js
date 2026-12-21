import { api } from "@/utils/api";

export const request = {
  async get(url, params = {}) {
    const response = await api.get(url, { params });
    return response.data;
  },

  async post(url, payload = {}) {
    const response = await api.post(url, payload);
    return response.data;
  },

  async put(url, payload = {}) {
    const response = await api.put(url, payload);
    return response.data;
  },

  async remove(url) {
    const response = await api.delete(url);
    return response.data;
  },
};
