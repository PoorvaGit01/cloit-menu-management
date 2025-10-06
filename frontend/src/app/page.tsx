"use client";

import { useMenus } from "@/hooks/useMenus";
import MenuTree from "@/components/MenuTree";
import LayoutWithSidebar from "@/components/layout/LayoutWithSidebar";
import MenuForm from "@/components/MenuForm"; 
import { FaFolder } from "react-icons/fa6";
import Image from "next/image";
import { useState } from "react";

export default function Page() {
  const { menus, addMenu, editMenu} = useMenus();

  const [selectedNode, setSelectedNode] = useState<any | null>(null);
  const [formData, setFormData] = useState({ name: "" });
  const [isAddingChild, setIsAddingChild] = useState(false);
  const [selectedMenuId, setSelectedMenuId] = useState<number | null>(null);


  const handleFormChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleFormSave = async () => {
    if (selectedNode) {
      if (isAddingChild) {
        await addMenu({ parentId: selectedNode.id, title: formData.name });
        setIsAddingChild(false);
        setFormData({ name: "" });
      } else {
        await editMenu(selectedNode.id, { title: formData.name });
      }
    }
  };

  const handleSelectNode = (node: any) => {
    setSelectedNode(node);
    setFormData({ name: node.title });
    setIsAddingChild(false);
  };

  const handleAddChildClick = (node: any) => {
    setSelectedNode(node);
    setFormData({ name: "" });
    setIsAddingChild(true);
  };

  const findNodeAndParent = (nodes: any[], id: number, parent: any = null, depth: number = 0): any => {
    for (const node of nodes) {
      if (node.id === id) return { node, parent, depth };
      if (node.children) {
        const result = findNodeAndParent(node.children, id, node, depth + 1);
        if (result) return result;
      }
    }
    return null;
  };
    function getParentTitle(selectedNode: any, menus: any[]): string {
    if (!selectedNode || selectedNode.parentId == null) return "Root";
    const findParent = (nodes: any[], id: number): any => {
      for (const node of nodes) {
        if (node.id === id) return node;
        if (node.children) {
          const found = findParent(node.children, id);
          if (found) return found;
        }
      }
      return null;
    };
    const parentNode = findParent(menus, selectedNode.parentId);
    return parentNode?.title ?? "Root";
  }

  const selectedMenuInfo = selectedMenuId ? findNodeAndParent(menus, selectedMenuId) : null;
  const selectedMenuNode = selectedMenuInfo?.node || null;

console.log(selectedNode,"selectedMenuInfo");
  return (
    <LayoutWithSidebar>
      <div className="p-6 flex md:flex-row justify-between max-lg:flex-wrap">
        <div className="">
          <div className="flex flex-col">
            <div className="flex gap-2 py-9 md:py-[30px] justify-start items-center">
              <FaFolder className="w-6 h-6 text-[#D0D5DD]" />
              <div className="text-[#D0D5DD]">/</div>
              <span className="text-[#101828] font-medium text-sm">Menus</span>
            </div>

            <div className="hidden md:flex gap-2 py-4 justify-start items-center">
              <div className="w-[52px] h-[52px] rounded-full bg-[#253BFF] flex items-center justify-center">
                <Image
                  src="/assets/menus.svg"
                  alt="Menu Icon"
                  width={24}
                  height={24}
                />
              </div>
              <span className="text-[#101828] font-extrabold text-[32px]">
                Menus
              </span>
            </div>

            <div className="flex flex-col gap-2 pt-3 pb-7 justify-start items-start">
              <span className="text-[#475467] font-normal text-sm">Menu</span>
              <div className="relative w-[349px]">
                <select
                  className="bg-[#F9FAFB] rounded px-4 py-[18px] text-[#101828] text-base w-full appearance-none focus:outline-none font-normal"
                  value={selectedMenuId ?? ''}
                  onChange={e => setSelectedMenuId(Number(e.target.value))}
                >
                  <option value="" disabled>Select a menu</option>
                  {menus.map(menu => (
                    <option key={menu.id} value={menu.id}>{menu.title}</option>
                  ))}
                </select>
                <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400">
                  <svg width="20" height="20" fill="none" viewBox="0 0 20 20">
                    <path
                      d="M6 8l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="rounded-[48px] bg-[#1D2939]  text-white text-sm font-bold px-8 py-3" type="button" onClick={() => (window as any).expandAllMenus && (window as any).expandAllMenus()}>
                Expand All
              </button>
              <button className=" border border-[#D0D5DD] rounded-[48px] bg-white  text-[#475467] text-sm font-bold px-8 py-3" type="button" onClick={() => (window as any).collapseAllMenus && (window as any).collapseAllMenus()}>
                Collapse All
              </button>
            </div>

            <div className="mt-4">
              {selectedMenuNode && (
                <MenuTree data={[selectedMenuNode]} onSelectNode={handleSelectNode} onAddChild={handleAddChildClick} />
              )}
            </div>
          </div>
        </div>

        <div className="mt-[86px] md:mt-[100px] xl:w-[calc(100%-540px)] w-full ml-[10px]">
          {selectedNode ? (
            <MenuForm
              menuId={String(selectedNode.id)}
              depth={selectedNode.parentId ?? null}
              parentData={getParentTitle(selectedNode, menus)}
              name={formData.name}
              onChange={handleFormChange}
              onSave={handleFormSave}
              isAddMode={isAddingChild}
            />
          ) : (
            <p className="text-gray-500">
              Select a menu item to edit details
            </p>
          )}
        </div>
      </div>
    </LayoutWithSidebar>
  );
}
