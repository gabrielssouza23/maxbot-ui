"use client";

import DataTable from "@/components/data-table";
import FilterTags from "@/components/filter-tags";
import HeaderSection from "@/components/header-section";
import SearchSection from "@/components/search-section";
import React, { useState } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
}

function Page() {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalItems, setTotalItems] = useState(12);
  
  const [activeFilters, setActiveFilters] = useState({
    types: new Set<string>(),
    titles: new Set<string>()
  });

  const handleRowsPerPageChange = (newRowsPerPage: number) => {
    setRowsPerPage(newRowsPerPage);
    setCurrentPage(1); 
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleTotalItemsChange = (total: number) => {
    setTotalItems(total);
    const totalPages = Math.ceil(total / rowsPerPage);
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  };

  const handleRemoveFilter = (filterType: 'types' | 'titles', value: string) => {
    const newFilters = { ...activeFilters };
    
    if (value === 'all') {
      newFilters[filterType] = new Set();
    } else {
      newFilters[filterType].delete(value);
    }
    
    setActiveFilters(newFilters);
    setCurrentPage(1);
  };

  const handleApplyFilters = (filters: { types: string[]; titles: string[] }) => {
    setActiveFilters({
      types: new Set(filters.types),
      titles: new Set(filters.titles)
    });
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setActiveFilters({
      types: new Set(),
      titles: new Set()
    });
    setCurrentPage(1);
  };

  const handleSave = (data: { type: string; title: string }) => {
    console.log("Saving new register:", data);
  };

  const handleDeleteItem = (id: number) => {
    console.log("Deleting item with ID:", id);
 
    if (confirm("Tem certeza que deseja excluir este item?")) {
      alert("Item excluído com sucesso!");
    }
  };

  const handleEditItem = (item: Product) => {
    console.log("Editing item:", item);
    alert(`Editando: ${item.name}`);
  };

  return (
    <div className="flex-1 flex flex-col px-6 py-6 gap-12">
      <HeaderSection 
        title="Segmentação" 
        onSave={handleSave}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}
      />

      <FilterTags 
        activeFilters={activeFilters}
        onRemoveFilter={handleRemoveFilter}
      />

      <SearchSection
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleRowsPerPageChange}
        totalItems={totalItems}
        currentPage={currentPage}
        onPageChange={handlePageChange}
      />

      <DataTable
        searchTerm={searchTerm}
        currentPage={currentPage}
        rowsPerPage={rowsPerPage}
        totalItems={totalItems}
        activeFilters={activeFilters}
        onTotalItemsChange={handleTotalItemsChange}
        onPageChange={handlePageChange}
        onDeleteItem={handleDeleteItem}
        onEditItem={handleEditItem}
      />
    </div>
  );
}

export default Page;
