import { supabase } from '@/integrations/supabase/client';

// Type definitions for tables not yet in auto-generated types
export interface Product {
  id: string;
  name: string;
  description: string | null;
  price: number;
  original_price: number | null;
  category_id: string | null;
  image_url: string | null;
  badge: string | null;
  stock: number;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  categories?: Category;
}

export interface Category {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserRole {
  id: string;
  user_id: string;
  role: 'admin' | 'moderator' | 'user';
  created_at: string;
}

// Type-safe wrapper using type assertion
const getTable = (tableName: string) => {
  return (supabase as any).from(tableName);
};

// Helper function to make typed queries
const db = {
  products: () => getTable('products'),
  categories: () => getTable('categories'),
  user_roles: () => getTable('user_roles'),
};

export default db;
