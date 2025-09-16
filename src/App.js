// CURRENCY CONVERTER

import { useEffect, useRef } from "react";
import { useCurrencyConverter } from "./convert-corrency";

export default function App() {
  const inputFocus = useRef(null);

  const {
    amount,
    fromCurrency,
    toCurrency,
    converted,
    error,
    setAmount,
    setFromCurrency,
    setToCurrency,
  } = useCurrencyConverter();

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

      {error ? (
        <Error error={error} />
      ) : (
        <ShowResult converted={converted} amount={amount} />
      )}
    </div>
  );
}

// HEADER

function Header() {
  return <h2 className="header">currency converter</h2>;
}

// SHOW RESULT
function ShowResult({ converted, amount }) {
  return <p className="result">{!amount ? " " : converted}</p>;
}

// ERROR MESSAGE
function Error({ error }) {
  return <p className="error">⛔ {error}</p>;
}
