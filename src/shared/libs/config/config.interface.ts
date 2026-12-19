// T — схема настроек. get возвращает значение того типа, который описан в схеме для ключа
export interface Config<T> {
  get<K extends keyof T>(key: K): T[K];
}
