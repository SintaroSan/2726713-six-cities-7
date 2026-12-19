// Случайное число в диапазоне [min, max] с заданным количеством знаков после запятой
export function generateRandomValue(min: number, max: number, fractionDigits = 0): number {
  return Number((Math.random() * (max - min) + min).toFixed(fractionDigits));
}

// Случайный элемент массива
export function getRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

// count случайных неповторяющихся элементов массива.
// Если count не указан — случайное количество от 1 до items.length.
export function getRandomItems<T>(items: T[], count = generateRandomValue(1, items.length)): T[] {
  const shuffledItems = [...items];

  // Перемешивание Фишера — Йетса
  for (let i = shuffledItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]];
  }

  return shuffledItems.slice(0, count);
}

export function getRandomBoolean(): boolean {
  return Math.random() < 0.5;
}

// Текст ошибки из чего угодно, что попало в catch
export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
