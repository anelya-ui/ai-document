import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

/**
 * Форматирование даты для отображения
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'dd.MM.yyyy', { locale: ru });
}

/**
 * Форматирование даты и времени
 */
export function formatDateTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return format(dateObj, 'dd.MM.yyyy HH:mm', { locale: ru });
}

/**
 * Форматирование суммы в KGS
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ru-KG', {
    style: 'currency',
    currency: 'KGS',
    minimumFractionDigits: 2,
  }).format(amount);
}

/**
 * Форматирование номера телефона
 */
export function formatPhone(phone: string): string {
  // +996 XXX XXX XXX
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 12 && cleaned.startsWith('996')) {
    return `+${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)} ${cleaned.slice(9)}`;
  }
  return phone;
}

/**
 * Форматирование ИНН
 */
export function formatINN(inn: string): string {
  // 1 2345 67890 1234
  if (inn.length === 14) {
    return `${inn.slice(0, 1)} ${inn.slice(1, 5)} ${inn.slice(5, 10)} ${inn.slice(10)}`;
  }
  return inn;
}
