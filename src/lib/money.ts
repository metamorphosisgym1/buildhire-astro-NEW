// Dollar amount as shown to customers: whole dollars plain ($1,100), cents always two digits ($142.50).
export const money = (n: number): string =>
  "$" +
  n.toLocaleString(
    "en-AU",
    Number.isInteger(n) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 }
  );
