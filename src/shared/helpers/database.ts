// Строка подключения к MongoDB.
// authSource=admin — пользователь (admin из docker-compose) создан в служебной базе admin,
// а данные приложения лежат в базе databaseName.
export function getMongoURI(
  username: string,
  password: string,
  host: string,
  port: string | number,
  databaseName: string,
): string {
  const credentials = `${encodeURIComponent(username)}:${encodeURIComponent(password)}`;
  return `mongodb://${credentials}@${host}:${port}/${databaseName}?authSource=admin`;
}
