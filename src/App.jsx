import { useState } from "react";
import LoanForm from "./components/LoanForm";
import AmortTable from "./components/AmortTable";

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-pink-100 text-gray-900 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl space-y-6">
        
        <header className="text-center">
  <h1 className="text-3xl font-bold tracking-wide text-[#e7c675]">
    Loan EMI Calculator
  </h1>
  <p className="text-slate-400 text-sm mt-1">
    Calculate monthly installments with precision.
  </p>
</header>

        <LoanForm onResult={setResult} />

{result?.schedule && (
  <div className="h-px bg-gradient-to-r from-transparent via-[#e7c675]/30 to-transparent my-2" />
)}

{result?.schedule && <AmortTable schedule={result.schedule} />}
        
      </div>
    </div>
  );
}