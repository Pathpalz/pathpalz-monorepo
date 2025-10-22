import numeral from "numeral";

export const MoneyFormat = (amount: number | string): string => {
  const numericAmount = typeof amount === "string" ? parseFloat(amount) : amount;

  // Format with 2 decimal places first
  let formattedAmount = numeral(numericAmount).format("0,0.00");

  // If the number ends with .00 (i.e., no meaningful decimal part), format without decimals
  if (numericAmount % 1 === 0) {
    formattedAmount = numeral(numericAmount).format("0,0");
  }

  return formattedAmount;
};
