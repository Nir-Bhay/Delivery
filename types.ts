export enum Role {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  MEMBER = 'MEMBER',
}

export enum Country {
  ALL = 'ALL',
  AMERICA = 'AMERICA',
  INDIA = 'INDIA',
}

export enum OrderStatus {
  CART = 'CART',
  PLACED = 'PLACED',
  CANCELLED = 'CANCELLED',
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: Role;
  country: Country; // ALL allows viewing all regions
  avatar: string;
}

export interface MenuItem {
  itemName: string;
  price: number;
  description: string;
}

export interface Restaurant {
  _id: string;
  name: string;
  menu: MenuItem[];
  country: Country;
  image: string;
}

export interface OrderItem extends MenuItem {
  restaurantId: string;
  restaurantName: string;
}

export interface Order {
  _id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  date: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}
