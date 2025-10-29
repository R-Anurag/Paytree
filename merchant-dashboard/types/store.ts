export interface Store {
  _id: string;
  userId: string;
  storeName: string;
  bio: string;
  theme: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Service {
  _id: string;
  storeId: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  isActive: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Theme {
  _id: string;
  storeId: string;
  primaryColor: string;
  backgroundColor: string;
  fontFamily: string;
  layout: 'grid' | 'list' | 'minimal';
}

export interface StoreApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}