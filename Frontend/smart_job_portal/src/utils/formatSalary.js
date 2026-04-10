const formatNumericValue = (value) => {
  const numericValue = Number(String(value).replace(/,/g, ""));

  if (Number.isNaN(numericValue)) return value;

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(numericValue);
};

export const formatSalary = (salary, fallback = "Salary not specified") => {
  if (!salary) return fallback;

  const raw = String(salary).trim();
  if (!raw) return fallback;

  if (raw.includes("$")) return raw;

  const normalized = raw
    .replace(/bdt/gi, "")
    .replace(/\btk\b/gi, "")
    .replace(/taka/gi, "")
    .replace(/৳/g, "")
    .trim();

  const numbers = normalized.match(/\d[\d,]*/g);

  if (!numbers?.length) {
    return raw;
  }

  const formattedNumbers = numbers.map((value) => `$${formatNumericValue(value)}`);

  if (numbers.length >= 2) {
    const suffix = normalized.includes("+") ? "+" : "";
    return `${formattedNumbers[0]} - ${formattedNumbers[1]}${suffix}`;
  }

  const suffix = normalized.includes("+") ? "+" : "";
  return `${formattedNumbers[0]}${suffix}`;
};

export default formatSalary;
