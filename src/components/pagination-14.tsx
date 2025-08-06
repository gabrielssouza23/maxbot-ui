"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import React from "react";

interface TablePaginationProps {
  rowsPerPage: number;
  onRowsPerPageChange: (value: number) => void;
  totalItems: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function TablePagination({ 
  rowsPerPage, 
  onRowsPerPageChange, 
  totalItems, 
  currentPage, 
  onPageChange 
}: TablePaginationProps) {
  const totalPages = Math.ceil(totalItems / rowsPerPage);
  const startItem = (currentPage - 1) * rowsPerPage + 1;
  const endItem = Math.min(currentPage * rowsPerPage, totalItems);

  return (
    <div className="w-full flex items-center gap-4">
      <div className="flex items-center gap-4">
        <Select 
          value={rowsPerPage.toString()} 
          onValueChange={(value) => onRowsPerPageChange(+value)}
        >
          <SelectTrigger className="w-[80px] px-4 py-2 bg-white border border-zinc-300 rounded-md">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="50">50</SelectItem>
            <SelectItem value="100">100</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="text-sm text-zinc-900">
        {totalItems > 0 
          ? `${startItem}-${endItem} de ${totalItems} resultados encontrados`
          : "0 resultados encontrados"
        }
      </div>
    </div>
  );
}
