"use client";

import React, { useState } from "react";
import { MdKeyboardArrowUp, MdKeyboardArrowDown } from "react-icons/md";
import { FaPlus } from "react-icons/fa6";
import {TreeNodeProps } from "@/types/menu";

const TreeNode: React.FC<TreeNodeProps> = ({
  node,
  selectedId,
  setSelectedId,
  onSelectNode,
  onAddChild,
  isOpenAll,
}) => {
  const [isOpen, setIsOpen] = useState(true);

  React.useEffect(() => {
    if (typeof isOpenAll === "boolean") {
      setIsOpen(isOpenAll);
    }
  }, [isOpenAll]);

  return (
    <div className="ml-4 mt-2 relative">
      <div
        className={`flex items-center gap-3 cursor-pointer `}
        onClick={() => {
          setSelectedId(node.id);
          onSelectNode?.(node);
        }}
      >
        {node.children && node.children.length > 0 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(!isOpen);
            }}
            className="text-sm p-[6px] text-[#101828]"
          >
            {isOpen ? <MdKeyboardArrowDown /> : <MdKeyboardArrowUp />}
          </button>
        )}

        <span className="font-normal text-sm text-[#101828] py-[6px]">
          {node.title}
        </span>

        {selectedId === node.id && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (onAddChild) {
                onAddChild(node);
              }
            }}
            className="bg-[#253BFF] flex justify-center items-center rounded-full w-6 h-6 ml-2"
          >
            <FaPlus className="text-white" />
          </button>
        )}
      </div>

      {isOpen && node.children && node.children.length > 0 && (
        <div className="relative ml-3">
          {node.children.map((child, idx) => (
            <div key={child.id} className="relative">
              <div
                className="absolute left-0 top-0 w-0.5 bg-[#98A2B3]"
                style={{ height: "100%" }}
              ></div>

              <div
                className="absolute left-0 top-4 w-4 h-0.5 bg-[#98A2B3]"
              ></div>

              <TreeNode
                node={child}
                selectedId={selectedId}
                setSelectedId={setSelectedId}
                onSelectNode={onSelectNode}
                onAddChild={onAddChild}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TreeNode;
