const currencies = [
  { country: "United States", code: "US", currency: "USD", symbol: "$" },
  { country: "United Kingdom", code: "GB", currency: "GBP", symbol: "£" },
  { country: "Eurozone", code: "EU", currency: "EUR", symbol: "€" },
  { country: "Japan", code: "JP", currency: "JPY", symbol: "¥" },
  { country: "China", code: "CN", currency: "CNY", symbol: "¥" },
  { country: "India", code: "IN", currency: "INR", symbol: "₹" },
  { country: "Canada", code: "CA", currency: "CAD", symbol: "C$" },
  { country: "Australia", code: "AU", currency: "AUD", symbol: "A$" },
  { country: "Switzerland", code: "CH", currency: "CHF", symbol: "CHF" },
  { country: "Nigeria", code: "NG", currency: "NGN", symbol: "₦" },
  { country: "South Africa", code: "ZA", currency: "ZAR", symbol: "R" },
  { country: "South Korea", code: "KR", currency: "KRW", symbol: "₩" },
  { country: "Russia", code: "RU", currency: "RUB", symbol: "₽" },
  { country: "Turkey", code: "TR", currency: "TRY", symbol: "₺" },
  { country: "Brazil", code: "BR", currency: "BRL", symbol: "R$" },
  { country: "Mexico", code: "MX", currency: "MXN", symbol: "MX$" },
  { country: "Thailand", code: "TH", currency: "THB", symbol: "฿" },
  { country: "Indonesia", code: "ID", currency: "IDR", symbol: "Rp" },
];

// Function that returns currency info by short country code
export const getCurrencySymbolByCountryCode = (
  currency: string | undefined
) => {
  if (currency === null || currency === undefined) return currencies[1].symbol;
  const symbol = currencies.find(
    (c) => c.currency.toUpperCase() === currency?.toUpperCase()
  );
  return symbol?.symbol || null;
};
// export const getCurrencySymbolByCurrency = (currency: string) => {
//   if(currency === null || currency === undefined) return currencies[1].symbol
// 	const symbol = currencies.find(
// 		(c) => c.currency.toUpperCase() === currency?.toUpperCase()
// 	);
// 	return symbol?.symbol || null;
// };

export const getCurrencyFromCountry = (country: any) => {
  switch (country) {
    case "GB":
      return "GBP";
    case "NG":
      return "NGN";
    default:
      return "GBP";
  }
};
