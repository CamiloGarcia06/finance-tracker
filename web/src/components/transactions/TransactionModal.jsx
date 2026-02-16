import { useState, useEffect } from 'react';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Button from '@/components/ui/Button';
import Alert from '@/components/ui/Alert';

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

const initialForm = {
  type: 'egreso',
  amount: '',
  concept: '',
  category: '',
  date: new Date().toISOString().split('T')[0],
};

export default function TransactionModal({
  isOpen,
  onClose,
  onSubmit,
  transaction = null,
  mode = 'create',
}) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && transaction) {
        setFormData({
          type: transaction.type,
          amount: String(transaction.amount),
          concept: transaction.concept || '',
          category: transaction.category || '',
          date: transaction.date
            ? new Date(transaction.date).toISOString().split('T')[0]
            : '',
        });
      } else {
        setFormData(initialForm);
      }
      setErrors({});
      setApiError('');
    }
  }, [isOpen, mode, transaction]);

  const validate = () => {
    const errs = {};
    if (!formData.type) errs.type = 'Selecciona un tipo';
    if (!formData.amount || Number(formData.amount) <= 0)
      errs.amount = 'Ingresa un monto mayor a 0';
    if (!formData.concept?.trim()) errs.concept = 'Ingresa un concepto';
    if (!formData.date) errs.date = 'Selecciona una fecha';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setApiError('');
    try {
      await onSubmit({
        type: formData.type,
        amount: Number(formData.amount),
        concept: formData.concept.trim(),
        category: formData.category || null,
        date: new Date(formData.date + 'T12:00:00').toISOString(),
      });
      onClose();
    } catch (err) {
      setApiError(err.response?.data?.detail || 'Error al guardar la transaccion');
    } finally {
      setIsSubmitting(false);
    }
  };

  const setField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={mode === 'create' ? 'Nueva Transaccion' : 'Editar Transaccion'}
      size="md"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            isLoading={isSubmitting}
          >
            {mode === 'create' ? 'Crear' : 'Guardar'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {apiError && <Alert type="error" message={apiError} onClose={() => setApiError('')} />}

        {/* Type selector */}
        <div>
          <label className="block text-sm font-medium text-dark mb-2">Tipo</label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setField('type', 'ingreso')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                formData.type === 'ingreso'
                  ? 'bg-lightsuccess border-success text-success-700'
                  : 'border-border text-bodytext hover:border-success'
              }`}
            >
              Ingreso
            </button>
            <button
              type="button"
              onClick={() => setField('type', 'egreso')}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium border transition-colors ${
                formData.type === 'egreso'
                  ? 'bg-lighterror border-error text-error-700'
                  : 'border-border text-bodytext hover:border-error'
              }`}
            >
              Egreso
            </button>
          </div>
          {errors.type && <p className="mt-1.5 text-sm text-error">{errors.type}</p>}
        </div>

        <Input
          label="Monto"
          type="number"
          value={formData.amount}
          onChange={(e) => setField('amount', e.target.value)}
          placeholder="0"
          min="1"
          step="1"
          error={errors.amount}
        />

        <Input
          label="Concepto"
          value={formData.concept}
          onChange={(e) => setField('concept', e.target.value)}
          placeholder="Ej: Compra supermercado"
          maxLength={255}
          error={errors.concept}
        />

        <Select
          label="Categoria"
          options={CATEGORIES}
          value={formData.category}
          onChange={(val) => setField('category', val)}
          placeholder="Seleccionar categoria (opcional)"
        />

        <div>
          <label className="block text-sm font-medium text-dark mb-2">Fecha</label>
          <input
            type="date"
            value={formData.date}
            onChange={(e) => setField('date', e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className={`flex h-10 w-full rounded-lg border bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-0 ${
              errors.date ? 'border-error focus:border-error' : 'border-border focus:border-primary'
            }`}
          />
          {errors.date && <p className="mt-1.5 text-sm text-error">{errors.date}</p>}
        </div>
      </form>
    </Modal>
  );
}
