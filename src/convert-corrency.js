import { useEffect, useState } from "react";
export function useCurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [converted, setConverted] = useState("");
  const [error, setError] = useState("");
  useEffect(
    function () {
      async function currencyConverter() {
        if (!amount || isNaN(amount) || amount <= 0) {
          setAmount("");
          return;
        }

        try {
          const res = await fetch(
            `https://api.frankfurter.app/latest?amount=${Number(
              amount
            )}&from=${fromCurrency}&to=${toCurrency}`
          );

          const data = await res.json();

          if (!res.ok) {
            throw new Error("something goes wrong!" + res.status);
          }

          setConverted(data.rates[toCurrency]);
          console.log(data);
        } catch (error) {
          console.error(error.message);
          setError(error.message);
        }
      }

      currencyConverter();
    },
    [amount, fromCurrency, toCurrency]
  );

  return {
    amount,
    fromCurrency,
    toCurrency,
    converted,
    error,
    setAmount,
    setFromCurrency,
    setToCurrency,
  };
}
