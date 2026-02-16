/**
 * Formatting utilities for currency, dates, and numbers.
 * Uses native Intl APIs — no external dependencies needed.
 */

const currencyFormatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat('es-CO');

const dateShort = new Intl.DateTimeFormat('es-CO', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

const dateFull = new Intl.DateTimeFormat('es-CO', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

const timeFormatter = new Intl.DateTimeFormat('es-CO', {
  hour: '2-digit',
  minute: '2-digit',
});

export function formatCurrency(amount) {
  if (amount == null) return '$0';
  return currencyFormatter.format(Number(amount));
}

export function formatDate(date, format = 'short') {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';

  switch (format) {
    case 'full':
      return dateFull.format(d);
    case 'iso':
      return d.toISOString().split('T')[0];
    case 'relative':
      return getRelativeTime(d);
    case 'short':
    default:
      return dateShort.format(d);
  }
}

export function formatTime(date) {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return timeFormatter.format(d);
}

export function formatPercentage(value, decimals = 1) {
  if (value == null) return '0%';
  return `${(Number(value)).toFixed(decimals)}%`;
}

export function formatNumber(number, decimals = 0) {
  if (number == null) return '0';
  return numberFormatter.format(Number(number).toFixed(decimals));
}

export function getRelativeTime(date) {
  const now = new Date();
  const d = new Date(date);
  const diffMs = now - d;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return 'Hace un momento';
  if (diffMin < 60) return `Hace ${diffMin} min`;
  if (diffHour < 24) return `Hace ${diffHour}h`;
  if (diffDay < 7) return `Hace ${diffDay}d`;
  return dateShort.format(d);
}

export function getTransactionSign(type) {
  return type === 'ingreso' ? '+' : '-';
}
