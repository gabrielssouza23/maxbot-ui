"use client"

import TablePagination from "@/components/pagination-14";
import { Input } from "@/components/ui/input";
import React from "react";

interface SearchSectionProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  rowsPerPage: number;
  onRowsPerPageChange: (value: number) => void;
  totalItems: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function SearchSection({
  searchTerm,
  onSearchChange,
  rowsPerPage,
  onRowsPerPageChange,
  totalItems,
  currentPage,
  onPageChange
}: SearchSectionProps) {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
      <TablePagination 
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={onRowsPerPageChange}
        totalItems={totalItems}
        currentPage={currentPage}
        onPageChange={onPageChange}
      />

      <div className="flex items-center gap-2 w-full md:w-auto">
        <Input
          placeholder="Pesquisar"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full md:w-64 py-5 px-4 rounded-full text-left border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
} 