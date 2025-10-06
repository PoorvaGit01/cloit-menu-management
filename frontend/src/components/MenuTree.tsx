import React, { useState } from "react";
import TreeNode from "./TreeNode";
import {MenuTreeProps } from "@/types/menu";

const MenuTree: React.FC<MenuTreeProps> = ({ data, onSelectNode, onAddChild }) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [isOpenAll, setIsOpenAll] = useState<null | boolean>(null);

  const handleExpandAll = () => setIsOpenAll(true);
  const handleCollapseAll = () => setIsOpenAll(false);

  (window as any).expandAllMenus = handleExpandAll;
  (window as any).collapseAllMenus = handleCollapseAll;

  return (
    <div className="ml-2">
      {data.map((node) => (
        <TreeNode
          key={node.id}
          node={node}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
          onSelectNode={onSelectNode}
          onAddChild={onAddChild}
          isOpenAll={isOpenAll}
        />
      ))}
    </div>
  );
};

export default MenuTree;
