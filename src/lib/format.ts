const euros = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
});

export function formatPrice(cents: number): string {
  return euros.format(cents / 100);
}

export function pad(value: number): string {
  return String(value).padStart(2, "0");
}
