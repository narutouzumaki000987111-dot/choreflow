export type Role = "OWNER" | "ADMIN" | "MEMBER";
export type Priority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export type Repeat = "ONCE" | "DAILY" | "WEEKLY" | "BIWEEKLY" | "MONTHLY";
export type Category =
  | "Kitchen"
  | "Bathroom"
  | "Laundry"
  | "Bedroom"
  | "Living Room"
  | "Garden"
  | "Shopping"
  | "Garbage"
  | "Pets"
  | "Bills"
  | "Cleaning"
  | "Other";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  avatarColor: string;
  createdAt: string;
}

export interface House {
  id: string;
  name: string;
  code: string;
  ownerId: string;
  createdAt: string;
  rotationMode: "FAIR" | "RANDOM";
}

export interface Membership {
  id: string;
  houseId: string;
  userId: string;
  role: Role;
  points: number;
  streak: number;
  joinedAt: string;
}

export interface Chore {
  id: string;
  houseId: string;
  title: string;
  description?: string;
  category: Category;
  priority: Priority;
  repeat: Repeat;
  room?: string;
  colorLabel: string;
  estimatedMinutes?: number;
  notes?: string;
  assigneeId: string | null;
  dueDate: string; // ISO date
  status: "PENDING" | "COMPLETED" | "OVERDUE" | "ARCHIVED";
  completedAt?: string;
  createdAt: string;
  lastAssignees: string[]; // history for rotation fairness
}

export interface ShoppingItem {
  id: string;
  houseId: string;
  name: string;
  category: string;
  quantity: string;
  assignedBuyerId: string | null;
  purchased: boolean;
  priority: Priority;
  createdAt: string;
}

export interface Bill {
  id: string;
  houseId: string;
  name: string;
  amount: number;
  category: string;
  dueDate: string;
  splitType: "EQUAL" | "CUSTOM";
  paidBy: string[];
  createdAt: string;
}

export interface Notification {
  id: string;
  houseId: string;
  userId: string;
  message: string;
  type: "ASSIGNED" | "REMINDER" | "OVERDUE" | "COMPLETED" | "SWAP";
  read: boolean;
  createdAt: string;
}

export interface DB {
  users: User[];
  houses: House[];
  memberships: Membership[];
  chores: Chore[];
  shoppingItems: ShoppingItem[];
  bills: Bill[];
  notifications: Notification[];
}
