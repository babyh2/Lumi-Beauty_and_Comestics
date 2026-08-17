export interface User {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  role: "customer" | "admin";
  metadata?: UserMetadata;
  created_at: string;
  updated_at: string;
}

export interface UserMetadata {
  avatar_url?: string;
  birth_date?: string;
  gender?: "male" | "female" | "other";
  email_verified?: boolean;
  status?: "active" | "inactive";
}

export interface Customer {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  metadata?: UserMetadata;
  created_at: string;
}

export interface AuthResponse {
  customer: Customer;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  phone?: string;
}
