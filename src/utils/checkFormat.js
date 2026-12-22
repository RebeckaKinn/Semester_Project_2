export function checkURLFormat(value = "") {
  if (typeof value !== "string" || value.trim() === "") return false;

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function checkFutureDate(date) {
  return (
    date instanceof Date &&
    Number.isFinite(date.getTime()) &&
    date.getTime() > Date.now()
  );
}
