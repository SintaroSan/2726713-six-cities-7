export function generateRandomValue(min: number, max: number, fractionDigits = 0): number {
  return Number((Math.random() * (max - min) + min).toFixed(fractionDigits));
}

export function getRandomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

export function getRandomItems<T>(items: T[], count = generateRandomValue(1, items.length)): T[] {
  const shuffledItems = [...items];

  for (let i = shuffledItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]];
  }

  return shuffledItems.slice(0, count);
}

export function getRandomBoolean(): boolean {
  return Math.random() < 0.5;
}

export function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
