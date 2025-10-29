const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

const getRequestOptions = (method = 'GET', body?: any) => ({
  method,
  credentials: 'include' as RequestCredentials,
  headers: {
    'Content-Type': 'application/json'
  },
  ...(body && { body: JSON.stringify(body) })
});

export const storeApi = {
  async getConfig() {
    const res = await fetch(`${API_BASE}/store/config`, getRequestOptions());
    return res.json();
  },

  async updateConfig(config: any) {
    const res = await fetch(`${API_BASE}/store/config`, getRequestOptions('PUT', config));
    return res.json();
  },

  async createConfig(config: any) {
    const res = await fetch(`${API_BASE}/store/config`, getRequestOptions('POST', config));
    return res.json();
  },

  async getServices() {
    const res = await fetch(`${API_BASE}/store/services`, getRequestOptions());
    return res.json();
  },

  async addService(service: any) {
    const res = await fetch(`${API_BASE}/store/services`, getRequestOptions('POST', service));
    return res.json();
  },

  async updateService(id: string, service: any) {
    const res = await fetch(`${API_BASE}/store/services/${id}`, getRequestOptions('PUT', service));
    return res.json();
  },

  async deleteService(id: string) {
    const res = await fetch(`${API_BASE}/store/services/${id}`, getRequestOptions('DELETE'));
    return res.json();
  },

  async toggleService(id: string) {
    const res = await fetch(`${API_BASE}/store/services/${id}/toggle`, getRequestOptions('PUT'));
    return res.json();
  }
};