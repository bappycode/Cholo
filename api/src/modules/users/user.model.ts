import type { ObjectId } from "mongodb";
import { db } from "../../config/db.ts";

export const USER_ROLES = ["PASSENGER", "OPERATOR", "ADMIN"] as const;

export type UserRole = (typeof USER_ROLES)[number];

// Everyone who signs up starts as a passenger.
export const DEFAULT_ROLE: UserRole = "PASSENGER";

export function isUserRole(value: unknown): value is UserRole {
  return USER_ROLES.includes(value as UserRole);
}

// The "user" collection is created and filled by Better Auth in the web app.
export interface User {
  _id: ObjectId;
  name: string;
  email: string;
  role?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export const usersCollection = db.collection<User>("user");
