import { Order, Product, User } from "@/types";

const API_URL = "http://localhost:3030";

// butun siparisleri getir
export const getOrders = async (): Promise<Order[]> => {
  const res = await fetch(`${API_URL}/orders`);
  return res.json();
};

// butun urunleri getir
export const getProducts = async (): Promise<Product[]> => {
  const res = await fetch(`${API_URL}/products`);
  return res.json();
};

// ID ile urun dil
export const deleteProduct = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE",
  });

  return res.json();
};

// bir urunu getir
export const getProduct = async (id: string): Promise<Product> => {
  const res = await fetch(`${API_URL}/products/${id}`);

  return res.json();
};

// urun olustur
export const createProduct = async (
  product: Omit<Product, "id">
): Promise<Product> => {
  const res = await fetch(`${API_URL}/products`, {
    method: "POST",
    body: JSON.stringify(product),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.json();
};

// urunu guncelle
export const updateProduct = async (
  id: string,
  product: Omit<Product, "id">
): Promise<Product> => {
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "PATCH",
    body: JSON.stringify(product),
    headers: {
      "Content-Type": "application/json",
    },
  });

  return res.json();
};

// kullanicilari getir
export const getUsers = async (): Promise<User[]> => {
  const res = await fetch(`${API_URL}/users`);
  return res.json();
};

// bir kullaniciyi getir
export const getUser = async (id: string): Promise<User> => {
  const res = await fetch(`${API_URL}/users/${id}`);
  return res.json();
};

// bir kullaniciyi banla
export const banUser = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/users/${id}`, {
    method: "DELETE",
  });

  return res.json();
};
