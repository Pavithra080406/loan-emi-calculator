import { useState } from "react";
import { calculateEMI, fmt } from "../lib/calc";

export default function LoanForm({onResult}) {
  const [principal, setPrincipal] = useState(500000);
  const [annualRate, setAnnualRate] = useState(8);
  const [tenure, setTenure] = useState(5);
  const [unit, setUnit] = useState("years");

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleCalc = (e) => {
    e.preventDefault();
    try {
      const out = calculateEMI(principal, annualRate, tenure, unit);
      setResult(out);
      setError("");
      onResult && onResult(out);
    } catch (err) {
      setResult(null);
      setError(err.message || "Invalid input");
      onResult && onResult(out);
    }
  };
  const handleCopy = () => {
  if (!result) return;
  const text = `Monthly EMI: ${fmt(result.emi)}`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text)
      .then(() => alert("EMI copied to clipboard ✅"))
      .catch(() => alert(text));
  } else {
    // fallback for older browsers
    alert(text);
  }
};

  const handleClear = () => {
    setPrincipal("");
    setAnnualRate("");
    setTenure("");
    setUnit("years");
    setResult(null);
    setError("");
  };
  

  return (
    <div className="space-y-3">
      <form
  onSubmit={handleCalc}
  className="bg-white p-6 rounded-2xl shadow-lg border border-pink-300 text-gray-900"
>
        <div className="grid gap-3 md:grid-cols-3">
          <div>
            <label className="text-sm text-slate-300">Principal (P)</label>
            <input
              className="mt-1 w-full rounded-md bg-white border border-pink-300 p-2 outline-none text-gray-900 placeholder-gray-500 focus:border-pink-500 focus:ring-1 focus:ring-pink-400"
              step="0.01"
              min="0"
              onWheel={(e) => e.currentTarget.blur()}
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              placeholder="e.g. 500000"
            />
          </div>

          <div>
            <label className="text-sm text-slate-300">Annual Rate (%)</label>
            <input
              className="mt-1 w-full rounded-md bg-white border border-pink-300 p-2 outline-none text-gray-900 placeholder-gray-500 focus:border-pink-500 focus:ring-1 focus:ring-pink-400"
              type="number"
              step="0.01"
              value={annualRate}
              onChange={(e) => setAnnualRate(e.target.value)}
              placeholder="e.g. 8"
            />
          </div>

          <div>
            <label className="text-sm text-slate-300">Tenure</label>
            <div className="mt-1 flex gap-2">
              <input
                className="mt-1 w-full rounded-md bg-white border border-pink-300 p-2 outline-none text-gray-900 placeholder-gray-500 focus:border-pink-500 focus:ring-1 focus:ring-pink-400"
                type="number"
                step="1"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                placeholder="e.g. 5"
              />
              <select
                className="rounded-md bg-white border border-pink-300 p-2 text-gray-900 focus:border-pink-500 focus:ring-1 focus:ring-pink-400"
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </div>
          </div>
        </div>

        {error && <p className="mt-2 text-red-400 text-sm">{error}</p>}

        <div className="mt-3 flex gap-2">
          <button
  type="submit"
  className="rounded-md bg-pink-600 hover:bg-pink-700 active:scale-95 transition px-4 py-2 font-semibold text-white shadow"
>
  Calculate EMI
</button>

<button
  type="button"
  onClick={handleClear}
  className="rounded-md bg-pink-200 hover:bg-pink-300 active:scale-95 transition px-4 py-2 text-gray-800 border border-pink-300"
>
  Clear
</button>
        </div>
      </form>

      {result && (
  <div className="space-y-3">
    <div className="grid gap-3 md:grid-cols-3">
      <Stat label="Monthly EMI" value={fmt(result.emi)} />
      <Stat label="Total Payment" value={fmt(result.totalPayment)} />
      <Stat label="Total Interest" value={fmt(result.totalInterest)} />
    </div>
    <button
  onClick={handleCopy}
  type="button"
  className="rounded-md bg-[#e7c675] text-[#10203b] hover:brightness-110 active:scale-95 transition px-3 py-2 font-semibold"
>
  Copy EMI
</button>
  </div>
)}
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl bg-white border border-pink-300 p-4 text-center shadow">
      <div className="text-xs tracking-wide text-pink-600 uppercase">{label}</div>
      <div className="text-xl font-bold mt-1 text-gray-900">{value}</div>
    </div>
  );
}