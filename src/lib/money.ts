// Dollar amount as shown to customers: whole dollars plain ($1,210), cents always two digits ($225.50).
export const money = (n: number): string =>
  "$" +
  n.toLocaleString(
    "en-AU",
    Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  );
