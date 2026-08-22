export function getReadingTime(content: string): string {
  const wordsPerMinute = 200;
  // Remove HTML and markdown markup
  const clean = content
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/[#*`_~\[\]()]/g, '')
    .trim();
  const words = clean.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / wordsPerMinute));
  return `${minutes} min de leitura`;
}
