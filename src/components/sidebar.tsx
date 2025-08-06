import {
  ChartNoAxesColumnIncreasing,
  GraduationCap,
  Headphones,
  Home,
  MessageSquareText,
  Plus,
  Settings,
  Users2,
  Zap,
} from "lucide-react";
import Image from "next/image";
import React from "react";

function Sidebar() {
  return (
    <aside className="sticky top-0 w-32 h-screen bg-white border-r flex flex-col justify-between items-center py-4">
      <div className="flex flex-col items-center gap-4">
        <Image src="/maxbot.png" alt="logo" width={60} height={60} />
        <nav className="flex flex-col items-center gap-10 mt-10">
          <Home size={30} color="#0b1479"/>
          <div className="relative">
            <div className="absolute -left-12 top-1/2 transform -translate-y-1/2 w-2 h-14 bg-blue-600 rounded-r-full"></div>
            <MessageSquareText size={30} color="white" fill="#0b1479"/>
          </div>
          <Users2 size={30} color="#0b1479"/>
          <ChartNoAxesColumnIncreasing size={30} color="#0b1479"/>
          <Zap size={30} color="#0b1479"/>
          <GraduationCap size={30} color="#0b1479"/>
          <Settings size={30} color="#0b1479"/>
          <Headphones size={30} color="#0b1479"/>
        </nav>
      </div>

      <button className="bg-orange-500 rounded-md p-2 hover:bg-orange-600 transition-colors">
        <Plus size={20} color="white" />
      </button>
    </aside>
  );
}

export default Sidebar;
