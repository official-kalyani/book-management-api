export const parseCSV = (content: string) => {
  const lines = content.trim().split('\n');
  const errors: any[] = [];
  const valid: any[] = [];

  lines.slice(1).forEach((line, index) => {
    const [title, author, year] = line.split(',');

    if (!title || !author || isNaN(Number(year))) {
      errors.push({ row: index + 2, message: 'Invalid data' });
    } else {
      valid.push({
        title: title.trim(),
        author: author.trim(),
        publishedYear: Number(year)
      });
    }
  });

  return { valid, errors };
};
