import { useState } from 'react';
import { Filter, X } from 'lucide-react';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';

const CATEGORIES = [
  { label: 'Alimentacion', value: 'Alimentacion' },
  { label: 'Transporte', value: 'Transporte' },
  { label: 'Servicios', value: 'Servicios' },
  { label: 'Salud', value: 'Salud' },
  { label: 'Entretenimiento', value: 'Entretenimiento' },
  { label: 'Educacion', value: 'Educacion' },
  { label: 'Salario', value: 'Salario' },
  { label: 'Otros', value: 'Otros' },
];

export default function TransactionFilters({ filters, onFilterChange }) {
  const [localFilters, setLocalFilters] = useState({
    type: filters.type || '',
    category: filters.category || '',
    dateFrom: filters.dateFrom || '',
    dateTo: filters.dateTo || '',
  });

  const handleApply = () => {
    onFilterChange(localFilters);
  };

  const handleClear = () => {
    const cleared = { type: '', category: '', dateFrom: '', dateTo: '' };
    setLocalFilters(cleared);
    onFilterChange(cleared);
  };

  const hasFilters = Object.values(localFilters).some(Boolean);

  return (
    <div className="bg-white rounded-xl shadow-card border border-border p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
        <Select
          label="Tipo"
          options={[
            { label: 'Ingresos', value: 'ingreso' },
            { label: 'Egresos', value: 'egreso' },
          ]}
          value={localFilters.type}
          onChange={(val) => setLocalFilters((f) => ({ ...f, type: val }))}
          placeholder="Todos"
        />

        <Select
          label="Categoria"
          options={CATEGORIES}
          value={localFilters.category}
          onChange={(val) => setLocalFilters((f) => ({ ...f, category: val }))}
          placeholder="Todas"
        />

        <div>
          <label className="block text-sm font-medium text-dark mb-2">Desde</label>
          <input
            type="date"
            value={localFilters.dateFrom}
            onChange={(e) => setLocalFilters((f) => ({ ...f, dateFrom: e.target.value }))}
            max={localFilters.dateTo || undefined}
            className="flex h-10 w-full rounded-lg border border-border bg-transparent px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-0"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-dark mb-2">Hasta</label>
          <input
            type="date"
            value={localFilters.dateTo}
            onChange={(e) => setLocalFilters((f) => ({ ...f, dateTo: e.target.value }))}
            min={localFilters.dateFrom || undefined}
            max={new Date().toISOString().split('T')[0]}
            className="flex h-10 w-full rounded-lg border border-border bg-transparent px-3 py-2 text-sm focus:outline-none focus:border-primary focus:ring-0"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="primary" size="sm" onClick={handleApply} className="flex-1">
            <Filter className="h-4 w-4" />
            Filtrar
          </Button>
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={handleClear}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
