"use client";
import Image from "next/image";
import React from "react";
import { MdMenuOpen } from "react-icons/md";
import { FaFolder } from "react-icons/fa6";
import { FaRegFolder } from "react-icons/fa6";

type SidebarProps = {
  onCloseSidebar?: () => void;
};

const Sidebar = ({ onCloseSidebar }: SidebarProps) => {

  return (
    <aside className="flex flex-col  bg-[#101828] md:m-6   rounded-[20px] w-[240px] items-start px-4 min-h-screen md:h-[calc(100vh-3rem)]">
      <div className="w-full flex justify-between items-center p-8">
        <Image
          src="/assets/gobbler.svg"
          alt="sidebar logo"
          width={70}
          height={21}
          className="w-8 md:w-[70px] h-5 md:h-[21px]"
        />
        <span className="inline-block">
          <MdMenuOpen
            className="text-white w-6 h-6 cursor-pointer"
            onClick={typeof window !== 'undefined' && window.innerWidth < 768 ? onCloseSidebar : undefined}
            aria-label="Close sidebar"
          />
        </span>
      </div>
      <div className="w-[204px]">
        <div className=" bg-[#1D2939] mt-[10px] m w-full rounded-[16px]">
          <div className="flex flex-col">
            <div className="flex justify-start items-center gap-4 p-3 text-white font-bold text-sm">
              <div className="w-6 h-6">
                <FaFolder className="size-full px-0.5 pt-1" />
              </div>
              <span>Systems</span>
            </div>
          </div>
          <div className="flex justify-start items-center gap-4 p-3 text-white font-bold text-sm">
            <div className="w-6 h-6">
              <Image
                src="/assets/system-code.svg"
                alt="folder"
                width={24}
                height={24}
                className="w-full h-full"
              />
            </div>
            <span className="text-[#667085] font-bold text-sm">System Code</span>
          </div>
          <div className="flex justify-start items-center gap-4 p-3 text-white font-bold text-sm">
            <div className="w-6 h-6">
              <Image
                src="/assets/properties.svg"
                alt="folder"
                width={24}
                height={24}
                className="w-full h-full"
              />
            </div>
            <span className="text-[#667085] font-bold text-sm">Properties</span>
          </div>
          <div className="flex justify-start items-center gap-4 p-3 text-[#101828] font-bold text-sm bg-[#9FF443] rounded-[16px]">
            <div className="w-6 h-6">
              <Image
                src="/assets/submenu.svg"
                alt="folder"
                width={24}
                height={24}
                className="w-full h-full"
              />
            </div>
            <span>Menus</span>
          </div>
          <div className="flex justify-start items-center gap-4 p-3 ">
            <div className="w-6 h-6">
              <Image
                src="/assets/properties.svg"
                alt="folder"
                width={24}
                height={24}
                className="w-full h-full"
              />
            </div>
            <span className="text-[#667085] font-bold text-sm">API List</span>
          </div>
        </div>
        <div className="flex justify-start items-center gap-4 p-3 mt-2 mb-2">
          <div className="w-6 h-6">
            <FaRegFolder className="size-full px-0.5 pt-1 text-[#475467]"/>
          </div>
          <span className="text-[#667085] font-bold text-sm">Users & Group</span>
        </div>
        <div className="flex justify-start items-center gap-4 p-3">
          <div className="w-6 h-6">
            <FaRegFolder className="size-full px-0.5 pt-1 text-[#475467]"/>
          </div>
          <span className="text-[#667085] font-bold text-sm">Competition</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
