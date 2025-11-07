// frontend/src/lib/calc.js
export function calculateEMI(P, annualRate, tenureValue, tenureUnit) {
  const principal = Number(P);
  const annual = Number(annualRate);
  const N =
    tenureUnit === "years" ? Number(tenureValue) * 12 : Number(tenureValue);
  const R = annual / 12 / 100;

  if (!isFinite(principal) || principal <= 0) throw new Error("Enter a valid principal (> 0).");
  if (!isFinite(annual) || annual < 0) throw new Error("Enter a valid annual rate (>= 0).");
  if (!isFinite(N) || N <= 0) throw new Error("Enter a valid tenure (> 0).");

  let emi;
  if (R === 0) emi = principal / N;
  else {
    const pow = Math.pow(1 + R, N);
    emi = (principal * R * pow) / (pow - 1);
  }

  const totalPayment = emi * N;
  const totalInterest = totalPayment - principal;

  // --- Build amortization schedule ---
  const schedule = [];
  let balance = principal;
  for (let m = 1; m <= N; m++) {
    const interest = R === 0 ? 0 : balance * R;
    let principalPart = emi - interest;
    if (m === N) principalPart = balance; // last row fix for rounding
    balance = Math.max(0, balance - principalPart);

    schedule.push({
      month: m,
      payment: emi,
      principal: principalPart,
      interest,
      balance,
    });
  }

  return { emi, totalPayment, totalInterest, schedule };
}

export const fmt = (n) =>
  "₹" +
  Number(n).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });