const API_BASE_URL = "http://192.168.0.153:8080";

class APIClient {
  private baseURL: string;
  private token: string | null = null;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
    this.loadToken();
  }

  private loadToken() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("authToken");
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== "undefined") {
      localStorage.setItem("authToken", token);
    }
  }

  getToken() {
    return this.token;
  }

  private getHeaders(isFormData = false) {
    const headers: any = {};
    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }
    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }
    return headers;
  }

  async get(endpoint: string): Promise<any> {
    const url = `${this.baseURL}${endpoint}`;
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: this.getHeaders(),
      });
      return this.handleResponse(response);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async post(endpoint: string, data: any): Promise<any> {
    const url = `${this.baseURL}${endpoint}`;
    try {
      const response = await fetch(url, {
        method: "POST",
        headers: this.getHeaders(),
        body: JSON.stringify(data),
      });
      return this.handleResponse(response);
    } catch (error) {
      throw this.handleError(error);
    }
  }

  private async handleResponse(response: Response) {
    let data;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok) {
      throw {
        status: response.status,
        data,
        message: data?.message || `HTTP ${response.status}`,
      };
    }

    return {
      status: response.status,
      data,
    };
  }

  private handleError(error: any) {
    console.error("API Error:", error);
    return {
      status: error.status || 500,
      data: error.data || null,
      message: error.message || "Network error",
    };
  }
}

export const apiClient = new APIClient();
