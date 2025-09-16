// CURRENCY CONVERTER

import { useEffect, useRef, useState } from "react";

export default function App() {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [converted, setConverted] = useState("");
  const [error, setError] = useState("");
  const inputFocus = useRef(null);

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

  useEffect(function () {
    inputFocus.current.focus();
  }, []);
  return (
    <div className="converter">
      <Header />
      <input
        type="text"
        placeholder="enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        ref={inputFocus}
      />

      {/* // SELECT FROM CURRENCY */}
      <select
        value={fromCurrency}
        onChange={(e) => setFromCurrency(e.target.value)}
      >
        <option>USD</option>
        <option>CAD</option>
        <option>AUD</option>
      </select>

      {/* SELECT TO CURRENCY  */}

      <select
        value={toCurrency}
        onChange={(e) => setToCurrency(e.target.value)}
      >
        <option>EUR</option>
        <option>INR</option>
        <option>JPY</option>
      </select>

      {error ? <Error error={error} /> : <ShowResult converted={converted} />}
    </div>
  );
}

// HEADER

function Header() {
  return <h2 className="header">currency converter</h2>;
}

// SHOW RESULT
function ShowResult({ converted }) {
  return <p className="result">{converted}</p>;
}

// ERROR MESSAGE
function Error({ error }) {
  return <p className="error">⛔ {error}</p>;
}
