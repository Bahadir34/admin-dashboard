export type NavItem = {
  icon: React.ReactNode;
  name: string;
  url?: string;
};

export type Order = {
  id: string;
  order_id: number;
  user_id: number;
  order_date: string;
  status: string;
  total_price: number;
  shipping_address: {
    street: string;
    city: string;
    postal_code: string;
    country: string;
  };
  items: {
    product_id: number;
    name: string;
    quantity: number;
    price: number;
  }[];
};

export type Data = {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string | string[];
    backgroundColor: string | string[];
    fill?: boolean;
    borderDash?: number[];
    tension?: number;
    borderWidth?: number;
  }[];
};

export type Product = {
  id: string;
  name: string;
  brand: string;
  price: string | number;
  stock: string | number;
  rating: string | number;
  reviews_count: string | number;
  category: string;
  image_url: string;
  description: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  address: {
    street: string;
    city: string;
    postal_code: string;
    country: string;
  };
  phone: string;
  orders: {
    order_id: number;
    product_id: number;
    quantity: number;
    total_price: number;
    order_date: string;
  }[];
};
