const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

const getAuthHeaders = () => ({
  'Authorization': `Bearer ${localStorage.getItem('token')}`,
  'Content-Type': 'application/json'
});

export const storeApi = {
  async getConfig() {
    const res = await fetch(`${API_BASE}/store/config`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  async updateConfig(config: any) {
    const res = await fetch(`${API_BASE}/store/config`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(config)
    });
    return res.json();
  },

  async createConfig(config: any) {
    const res = await fetch(`${API_BASE}/store/config`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(config)
    });
    return res.json();
  },

  async getServices() {
    const res = await fetch(`${API_BASE}/store/services`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  async addService(service: any) {
    const res = await fetch(`${API_BASE}/store/services`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(service)
    });
    return res.json();
  },

  async updateService(id: string, service: any) {
    const res = await fetch(`${API_BASE}/store/services/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(service)
    });
    return res.json();
  },

  async deleteService(id: string) {
    const res = await fetch(`${API_BASE}/store/services/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  async toggleService(id: string) {
    const res = await fetch(`${API_BASE}/store/services/${id}/toggle`, {
      method: 'PUT',
      headers: getAuthHeaders()
    });
    return res.json();
  }
};