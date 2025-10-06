export type MenuItem = {
  id: number; 
  title: string;
  parentId?: number;
  children?: MenuItem[];
};
export interface MenuTreeProps {
  data: MenuItem[];
  onSelectNode?: (node: MenuItem) => void;
  onAddChild?: (node: MenuItem) => void;
}
export interface TreeNodeProps {
  node: MenuItem;
  selectedId: number | null;
  setSelectedId: (id: number) => void;
  onSelectNode?: (node: MenuItem) => void;
  onAddChild?: (node: MenuItem) => void;
  isOpenAll?: boolean | null;
}
export interface MenuFormProps {
  menuId: string;
  depth: number;
  parentData: string;
  name: string;
  onChange: (field: string, value: string) => void;
  onSave: () => void;
  isAddMode?: boolean;
}