"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FolderOpen, ChevronUp, ChevronDown, EllipsisVertical, Edit, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { useState, useMemo, useEffect } from "react";

interface Product {
  id: number;
  name: string;
  category: string;
}

interface RoundedCornersTableProps {
  searchTerm?: string;
  currentPage?: number;
  rowsPerPage?: number;
  onTotalItemsChange?: (total: number) => void;
  activeFilters?: {
    types: Set<string>;
    titles: Set<string>;
  };
  onDeleteItem?: (id: number) => void;
  onEditItem?: (item: Product) => void;
}

const products: Product[] = [
  {
    id: 1,
    name: "Segmentação por Localização",
    category: "Contato",
  },
  {
    id: 2,
    name: "Segmentação por Idade",
    category: "Empresa",
  },
  {
    id: 3,
    name: "Segmentação por Comportamento",
    category: "Contato",
  },
  {
    id: 4,
    name: "Segmentação por Interesses",
    category: "Empresa",
  },
  {
    id: 5,
    name: "Segmentação por Renda",
    category: "Empresa",
  },
  {
    id: 6,
    name: "Segmentação por Ocupação",
    category: "Empresa",
  },
  {
    id: 7,
    name: "Segmentação por Educação",
    category: "Empresa",
  },
  {
    id: 8,
    name: "Segmentação por Religião",
    category: "Contato",
  },
  {
    id: 9,
    name: "Segmentação por Estilo de Vida",
    category: "Contato",
  },
  {
    id: 10,
    name: "Segmentação por Personalidade",
    category: "Contato",
  },
  {
    id: 11,
    name: "Segmentação por Benefícios",
    category: "Contato",
  },
  {
    id: 12,
    name: "Segmentação por Status de Usuário",
    category: "Empresa",
  },
];

export default function RoundedCornersTable({ 
  searchTerm = "", 
  currentPage = 1, 
  rowsPerPage = 10,
  onTotalItemsChange,
  activeFilters = { types: new Set(), titles: new Set() },
  onDeleteItem,
  onEditItem
}: RoundedCornersTableProps) {
  const [selectAll, setSelectAll] = useState<boolean | "indeterminate">(false);
  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [tableData, setTableData] = useState<Product[]>(products);

  // Filter products based on search term and active filters
  const filteredProducts = useMemo(() => {
    let filtered = tableData;

    // Apply search filter
    if (searchTerm.trim()) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchLower) ||
        product.category.toLowerCase().includes(searchLower)
      );
    }

    // Apply type filters
    if (activeFilters.types.size > 0) {
      filtered = filtered.filter(product => 
        activeFilters.types.has(product.category)
      );
    }

    // Apply title filters
    if (activeFilters.titles.size > 0) {
      filtered = filtered.filter(product => 
        activeFilters.titles.has(product.name)
      );
    }

    return filtered;
  }, [tableData, searchTerm, activeFilters]);

  // Sort the filtered products based on current sort state
  const sortedProducts = useMemo(() => {
    if (!sortField) return filteredProducts;
    
    return [...filteredProducts].sort((a, b) => {
      const aValue = a[sortField as keyof Product];
      const bValue = b[sortField as keyof Product];
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        const comparison = aValue.localeCompare(bValue);
        return sortDirection === 'asc' ? comparison : -comparison;
      }
      
      return 0;
    });
  }, [filteredProducts, sortField, sortDirection]);

  // Paginate the sorted products
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    return sortedProducts.slice(startIndex, endIndex);
  }, [sortedProducts, currentPage, rowsPerPage]);

  const hasResults = paginatedProducts.length > 0;
  const totalItems = sortedProducts.length;

  // Notify parent component of total items change
  useEffect(() => {
    onTotalItemsChange?.(totalItems);
  }, [totalItems, onTotalItemsChange]);

  // Update select all based on individual selections
  const updateSelectAll = (selectedIds: Set<number>) => {
    if (selectedIds.size === 0) {
      setSelectAll(false);
    } else if (selectedIds.size === paginatedProducts.length) {
      setSelectAll(true);
    } else {
      setSelectAll("indeterminate");
    }
  };

  // Handle individual checkbox change
  const handleItemSelect = (id: number, checked: boolean) => {
    const newSelected = new Set(selectedItems);
    if (checked) {
      newSelected.add(id);
    } else {
      newSelected.delete(id);
    }
    setSelectedItems(newSelected);
    updateSelectAll(newSelected);
  };

  // Handle select all change
  const handleSelectAll = (checked: boolean | "indeterminate") => {
    if (checked === true) {
      const allIds = new Set(paginatedProducts.map(p => p.id));
      setSelectedItems(allIds);
      setSelectAll(true);
    } else {
      setSelectedItems(new Set());
      setSelectAll(false);
    }
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field: string) => {
    if (sortField !== field) {
      return <ChevronUp className="w-4 h-4 text-gray-400" />;
    }
    return sortDirection === 'asc' 
      ? <ChevronUp className="w-4 h-4 text-gray-600" />
      : <ChevronDown className="w-4 h-4 text-gray-600" />;
  };

  const handleDelete = (id: number) => {
    setTableData(prev => prev.filter(item => item.id !== id));
    onDeleteItem?.(id);
  };

  const handleEdit = (item: Product) => {
    onEditItem?.(item);
  };

  return (
    <div className="w-full border rounded-md overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-gray-50">
            <TableHead className="pl-4 w-12">
              <Checkbox 
                checked={selectAll}
                onCheckedChange={handleSelectAll}
                className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
              />
            </TableHead>
            <TableHead 
              className="cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={() => handleSort('name')}
            >
              <div className="flex items-center gap-2">
                Título
                {getSortIcon('name')}
              </div>
            </TableHead>
            <TableHead 
              className="cursor-pointer hover:bg-gray-100 transition-colors"
              onClick={() => handleSort('category')}
            >
              <div className="flex items-center gap-2">
                Tipo
                {getSortIcon('category')}
              </div>
            </TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {hasResults ? (
            paginatedProducts.map((product) => (
              <TableRow key={product.id} className="odd:bg-muted/50">
                <TableCell className="pl-4">
                  <Checkbox 
                    checked={selectedItems.has(product.id)}
                    onCheckedChange={(checked) => handleItemSelect(product.id, checked as boolean)}
                    className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                  />
                </TableCell>
                <TableCell className="font-medium">{product.name}</TableCell>
                <TableCell>{product.category}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="hover:text-blue-800 text-sm p-1 rounded hover:bg-gray-100">
                        <EllipsisVertical className="w-4 h-4" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-32">
                      <DropdownMenuItem 
                        onClick={() => handleEdit(product)}
                        className="cursor-pointer"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Editar
                      </DropdownMenuItem>
                      <DropdownMenuItem 
                        onClick={() => handleDelete(product.id)}
                        className="cursor-pointer text-red-600 focus:text-red-600"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Excluir
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={4} className="h-96">
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <div className="relative mb-6">
                    <div className="w-24 h-24 bg-gray-200 rounded-lg flex items-center justify-center mb-2">
                      <FolderOpen className="w-12 h-12 text-gray-400" />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                      <div className="w-4 h-4 bg-gray-400 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm max-w-md">
                    {searchTerm.trim() || activeFilters.types.size > 0 || activeFilters.titles.size > 0
                      ? `Nenhum resultado encontrado para os filtros aplicados`
                      : "Pressione \"Buscar\" para visualizar registros com os filtros padrões aplicados."
                    }
                  </p>
                </div>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
