const birthDateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});
const createdAtFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export function formatBirthDate(value: string): string {
  const date = new Date(value);
  return birthDateFormatter.format(date);
}

export function formatCreatedAt(value: string): string {
  const date = new Date(value);
  return createdAtFormatter.format(date);
}
