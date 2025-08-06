import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BellDotIcon, ChevronDownIcon } from "lucide-react";
import React from "react";

function Navbar() {
  return (
    <div className="flex items-center justify-between w-full px-6 h-full bg-white border-b">
      <div className="flex items-center">
        <h1 className="text-2xl font-bold text-gray-800">Atendimento</h1>
      </div>

      <div className="flex items-center gap-4">
        <BellDotIcon className="w-6 h-6 text-gray-600" />
        <div className="flex items-center gap-2">
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://github.com/shadcn.png" className=" rounded-full" />
            <AvatarFallback>Mateus Oliveira</AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-medium text-gray-800">Mateus Oliveira</p>
            <p className="text-xs text-gray-600">Colaborador</p>
          </div>
          <ChevronDownIcon className="w-6 h-6 text-gray-600" />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
