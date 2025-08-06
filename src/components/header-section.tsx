"use client"

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter, Plus } from "lucide-react";
import React, { useState } from "react";

interface HeaderSectionProps {
  title: string;
  onSave?: (data: { type: string; title: string }) => void;
  onApplyFilters?: (filters: { types: string[]; titles: string[] }) => void;
  onClearFilters?: () => void;
}

export default function HeaderSection({ title, onSave, onApplyFilters, onClearFilters }: HeaderSectionProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    type: "",
    title: ""
  });
  const [filterFormData, setFilterFormData] = useState({
    selectedTypes: [] as string[],
    selectedTitles: [] as string[]
  });

  const handleFormChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFilterFormChange = (field: string, value: string[]) => {
    setFilterFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    if (formData.type && formData.title) {
      onSave?.(formData);
      setFormData({ type: "", title: "" });
      setDialogOpen(false);
      alert("Registro salvo com sucesso!");
    } else {
      alert("Por favor, preencha todos os campos obrigatórios.");
    }
  };

  const handleApplyFilters = () => {
    onApplyFilters?.({
      types: filterFormData.selectedTypes,
      titles: filterFormData.selectedTitles
    });
    setFilterDialogOpen(false);
  };

  const handleClearFilters = () => {
    setFilterFormData({
      selectedTypes: [],
      selectedTitles: []
    });
    onClearFilters?.();
    setFilterDialogOpen(false);
  };

  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold text-zinc-800">{title}</h1>
      <div className="flex items-center gap-2">
        <Dialog open={filterDialogOpen} onOpenChange={setFilterDialogOpen}>
          <DialogTrigger asChild>
            <button className="px-6 py-4 border border-zinc-300 rounded text-sm cursor-pointer flex items-center gap-2">
              <Filter size={20} /> Filtros
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Filtros</DialogTitle>
              <DialogDescription>
                Selecione os filtros que deseja aplicar
              </DialogDescription>
            </DialogHeader>
            
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <Label>Tipo</Label>
                <Select 
                  value={filterFormData.selectedTypes.join(',')} 
                  onValueChange={(value) => handleFilterFormChange("selectedTypes", value ? value.split(',') : [])}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione os tipos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Empresa">Empresa</SelectItem>
                    <SelectItem value="Contato">Contato</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label>Título</Label>
                <Select 
                  value={filterFormData.selectedTitles.join(',')} 
                  onValueChange={(value) => handleFilterFormChange("selectedTitles", value ? value.split(',') : [])}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione os títulos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Segmentação por Localização">Segmentação por Localização</SelectItem>
                    <SelectItem value="Segmentação por Idade">Segmentação por Idade</SelectItem>
                    <SelectItem value="Segmentação por Comportamento">Segmentação por Comportamento</SelectItem>
                    <SelectItem value="Segmentação por Interesses">Segmentação por Interesses</SelectItem>
                    <SelectItem value="Segmentação por Renda">Segmentação por Renda</SelectItem>
                    <SelectItem value="Segmentação por Ocupação">Segmentação por Ocupação</SelectItem>
                    <SelectItem value="Segmentação por Educação">Segmentação por Educação</SelectItem>
                    <SelectItem value="Segmentação por Religião">Segmentação por Religião</SelectItem>
                    <SelectItem value="Segmentação por Estilo de Vida">Segmentação por Estilo de Vida</SelectItem>
                    <SelectItem value="Segmentação por Personalidade">Segmentação por Personalidade</SelectItem>
                    <SelectItem value="Segmentação por Benefícios">Segmentação por Benefícios</SelectItem>
                    <SelectItem value="Segmentação por Status de Usuário">Segmentação por Status de Usuário</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <DialogFooter className="flex gap-2">
              <Button 
                variant="outline" 
                onClick={handleClearFilters}
                className="border-red-500 text-red-500 hover:bg-red-50"
              >
                Limpar
              </Button>
              <Button onClick={handleApplyFilters} className="bg-maxbotBlue text-white">
                Aplicar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <button className="bg-maxbotBlue text-white p-4 rounded transition hover:bg-maxbotBlue/80 cursor-pointer">
              <Plus size={20} />
            </button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Novo Registro</DialogTitle>
            </DialogHeader>
            <div className="w-full h-px bg-zinc-300" />

            <div className="flex flex-col gap-4">
              <Label>Tipo *</Label>
              <Select 
                value={formData.type} 
                onValueChange={(value) => handleFormChange("type", value)}
              >
                <SelectTrigger className="border border-zinc-500">
                  <SelectValue placeholder="Tipo de Segmento" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem className="text-maxbotBlue" value="Contato">
                    Contato
                  </SelectItem>
                  <SelectItem className="text-maxbotBlue" value="Empresa">
                    Empresa
                  </SelectItem>
                </SelectContent>
              </Select>
              <Label>Título *</Label>
              <Input 
                placeholder="Nome do Segmento" 
                className="border border-zinc-500"
                value={formData.title}
                onChange={(e) => handleFormChange("title", e.target.value)}
              />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button className="border border-maxbotBlue text-maxbotBlue" variant="outline">
                  Fechar
                </Button>
              </DialogClose>
              <Button className="bg-maxbotBlue text-white" onClick={handleSave}>
                Registrar
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
} 