"use client";
import { MenuFormProps } from "@/types/menu";
import React from "react";

const MenuForm: React.FC<MenuFormProps> = ({
  menuId,
  depth,
  parentData,
  name,
  onChange,
  onSave,
  isAddMode,
}) => {
  return (
    <div className=" bg-white rounded-lg">
      <div className="mb-[17px]">
        <label className="block text-sm font-normal text-[#475467] mb-1">
           Menu ID
        </label>
        <input
          type="text"
          value={menuId}
          readOnly
          className="w-full pl-4 py-[18px] rounded-[16px] bg-[#F9FAFB] text-[#667085] focus:outline-none text-base"
        />
      </div>

      <div className="mb-[21px] md:mr-[100px]">
        <label className="block text-base font-normal text-[#475467] mb-1">
          Depth
        </label>
        <input
          type="text"
          value={depth}
          readOnly
          className="w-full pl-4 py-[18px] rounded-[16px] bg-[#EAECF0] font-normal text-[#475467] focus:outline-none text-base"
        />
      </div>

      <div className="mb-[5px]  md:mr-[100px]">
        <label className="block text-sm font-normal text-[#475467] mb-1">
          Parent Data
        </label>
        <input
          type="text"
          value={parentData}
          readOnly
          className="w-full pl-4 py-[18px] rounded-[16px] bg-[#F9FAFB] font-normal text-[#475467] focus:outline-none text-base"
        />
      </div>

      <div className="mb-6  md:mr-[100px]">
        <label className="block text-sm font-normal text-[#475467] mb-1">
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => onChange("name", e.target.value)}
          className="w-full pl-4 py-[18px] rounded-[16px] bg-[#F9FAFB] font-normal text-[#475467] focus:outline-none text-base"
        />
      </div>

     <div className="mr-[100px] mb-[21px]">
       <button
        onClick={onSave}
        className="w-full  py-[19px] text-sm rounded-full bg-[#253BFF] text-white font-bold hover:bg-[#1626cc] transition"
      >
        {isAddMode ? "Save" : "Update"}
      </button>
     </div>
    </div>
  );
};

export default MenuForm;
