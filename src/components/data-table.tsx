"use client"

import RoundedCornersTable from "@/components/table-04";
import PaginationControls from "@/components/pagination-controls";
import React from "react";

interface Product {
  id: number;
  name: string;
  category: string;
}

interface DataTableProps {
  searchTerm: string;
  currentPage: number;
  rowsPerPage: number;
  totalItems: number;
  activeFilters: {
    types: Set<string>;
    titles: Set<string>;
  };
  onTotalItemsChange: (total: number) => void;
  onPageChange: (page: number) => void;
  onDeleteItem?: (id: number) => void;
  onEditItem?: (item: Product) => void;
}

export default function DataTable({
  searchTerm,
  currentPage,
  rowsPerPage,
  totalItems,
  activeFilters,
  onTotalItemsChange,
  onPageChange,
  onDeleteItem,
  onEditItem
}: DataTableProps) {
  const totalPages = Math.ceil(totalItems / rowsPerPage);

  return (
    <>
      <RoundedCornersTable 
        searchTerm={searchTerm}
        currentPage={currentPage}
        rowsPerPage={rowsPerPage}
        onTotalItemsChange={onTotalItemsChange}
        activeFilters={activeFilters}
        onDeleteItem={onDeleteItem}
        onEditItem={onEditItem}
      />

      <PaginationControls
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={onPageChange}
      />
    </>
  );
} 