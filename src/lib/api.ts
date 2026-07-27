import axios, { AxiosInstance, AxiosError } from "axios";

// Create axios instance with base configuration
const apiClient: AxiosInstance = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com", // Example external API
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      console.error("Unauthorized access");
    }
    return Promise.reject(error);
  }
);

// ============ TEMPLATE CRUD OPERATIONS ============

export interface Template {
  id: number;
  title: string;
  body: string;
  userId?: number;
}

export interface CreateTemplatePayload {
  title: string;
  body: string;
  userId: number;
}

// GET - Fetch all templates
export const getTemplates = async (): Promise<Template[]> => {
  const { data } = await apiClient.get<Template[]>("/posts?_limit=12");
  return data;
};

// GET - Fetch single template by ID
export const getTemplateById = async (id: number): Promise<Template> => {
  const { data } = await apiClient.get<Template>(`/posts/${id}`);
  return data;
};

// CREATE - Add new template
export const createTemplate = async (payload: CreateTemplatePayload): Promise<Template> => {
  const { data } = await apiClient.post<Template>("/posts", payload);
  return data;
};

// UPDATE - Update template by ID
export const updateTemplate = async (
  id: number,
  payload: Partial<CreateTemplatePayload>
): Promise<Template> => {
  const { data } = await apiClient.put<Template>(`/posts/${id}`, payload);
  return data;
};

// DELETE - Delete template by ID
export const deleteTemplate = async (id: number): Promise<void> => {
  await apiClient.delete(`/posts/${id}`);
};

// SEARCH - Filter templates
export const searchTemplates = async (query: string): Promise<Template[]> => {
  const allTemplates = await getTemplates();
  return allTemplates.filter(
    (template) =>
      template.title.toLowerCase().includes(query.toLowerCase()) ||
      template.body.toLowerCase().includes(query.toLowerCase())
  );
};

export default apiClient;
