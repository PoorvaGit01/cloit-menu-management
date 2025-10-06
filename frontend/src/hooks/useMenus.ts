import { useEffect, useState } from "react";
import { fetchMenus, createMenu, updateMenu, deleteMenu } from "@/api/menuApi";
import { MenuItem } from "@/types/menu";

export function useMenus() {
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadMenus = async () => {
    setLoading(true);
    try {
      const data = await fetchMenus();
      setMenus(data);
      setError(null);
    } catch (err: any) {
      setError(err.message || "Failed to fetch menus");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMenus();
  }, []);

  const addMenu = async (menu: { title: string; parentId?: number | null }) => {
    const newMenu = await createMenu(menu);
    await loadMenus();
    return newMenu;
  };

  const editMenu = async (id: number, menu: { title: string; parentId?: number | null }) => {
    const updated = await updateMenu(id, menu);
    await loadMenus();
    return updated;
  };

  const removeMenu = async (id: number) => {
    await deleteMenu(id);
    await loadMenus();
  };

  return { menus, loading, error, addMenu, editMenu, removeMenu, reload: loadMenus };
}
