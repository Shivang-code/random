// src/services/auth.ts
export interface User {
  id: string;
  email: string;
  name: string;
  provider: "email" | "google";
}

export const mockDatabase: Record<string, User> = {};

export const signupWithEmail = async (email: string, otp: string): Promise<User> => {
  if (otp !== "123456") throw new Error("Invalid OTP");
  const user: User = { id: Date.now().toString(), email, name: email.split("@")[0], provider: "email" };
  mockDatabase[user.email] = user;
  localStorage.setItem("token", "mock-jwt-token"); // Save JWT
  localStorage.setItem("user", JSON.stringify(user));
  return user;
};

export const loginWithGoogle = async (): Promise<User> => {
  // mock Google login
  const user: User = { id: Date.now().toString(), email: "googleuser@gmail.com", name: "Google User", provider: "google" };
  mockDatabase[user.email] = user;
  localStorage.setItem("token", "mock-jwt-token");
  localStorage.setItem("user", JSON.stringify(user));
  return user;
};

export const getCurrentUser = (): User | null => {
  const data = localStorage.getItem("user");
  return data ? JSON.parse(data) : null;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
