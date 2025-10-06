import axios from "axios";
import { MenuItem } from "@/types/menu";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export const fetchMenus = async (): Promise<MenuItem[]> => {
  const res = await axios.get(`${API_URL}/menus`);
  return res.data;
};

export const createMenu = async (data: { title: string; parentId?: number | null }): Promise<MenuItem> => {
  const res = await axios.post(`${API_URL}/menus`, data);
  return res.data;
};

export const updateMenu = async (id: number, data: { title: string; parentId?: number | null }): Promise<MenuItem> => {
  const res = await axios.patch(`${API_URL}/menus/${id}`, data);
  return res.data;
};

export const deleteMenu = async (id: number): Promise<MenuItem> => {
  const res = await axios.delete(`${API_URL}/menus/${id}`);
  return res.data;
};
