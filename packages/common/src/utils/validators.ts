/**
 * Проверка ИНН Кыргызстана
 */
export function validateINN(inn: string): boolean {
  // ИНН в КР: 14 цифр
  if (!/^\d{14}$/.test(inn)) {
    return false;
  }
  return true;
}

/**
 * Проверка email
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Проверка телефона КР
 */
export function validatePhone(phone: string): boolean {
  // Формат: +996XXXXXXXXX
  const phoneRegex = /^\+996\d{9}$/;
  return phoneRegex.test(phone);
}

/**
 * Проверка UUID
 */
export function validateUUID(uuid: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}
