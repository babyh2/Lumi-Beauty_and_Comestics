export type UserRole = "customer" | "admin";

export interface MockUser {
  email: string;
  password: string;
  name: string;
  role: UserRole;
}

export const MOCK_USERS: MockUser[] = [
  { email: "john@mail.com", password: "password", name: "John Doe", role: "customer" },
  { email: "admin@lumi.beauty", password: "admin123", name: "Lorrayne M.", role: "admin" },
];

export function findUser(email: string, password: string): MockUser | undefined {
  const needle = email.trim().toLowerCase();
  return MOCK_USERS.find((u) => u.email.toLowerCase() === needle && u.password === password);
}

export function findUserByEmail(email: string): MockUser | undefined {
  const needle = email.trim().toLowerCase();
  return MOCK_USERS.find((u) => u.email.toLowerCase() === needle);
}
