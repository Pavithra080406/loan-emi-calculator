import { fmt } from "../lib/calc";

export default function AmortTable({ schedule }) {
  if (!schedule || schedule.length === 0) return null;

  const exportCSV = () => {
    const header = ["Month", "Payment", "Principal", "Interest", "Balance"];
    const rows = schedule.map((r) => [
      r.month,
      r.payment.toFixed(2),
      r.principal.toFixed(2),
      r.interest.toFixed(2),
      r.balance.toFixed(2),
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "amortization_schedule.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-6 rounded-2xl bg-white border border-pink-300 p-4 shadow-lg text-gray-900">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Amortization Schedule</h3>
        <button
  onClick={exportCSV}
  className="rounded-md bg-[#e7c675] text-[#0e1a34] hover:brightness-110 active:scale-95 transition px-4 py-1 text-sm font-semibold"
>
  Export CSV
</button>
      </div>

      <div className="max-h-80 overflow-auto">
        <table className="w-full text-right">
          <thead className="text-xs uppercase tracking-wider text-[#e7c675]/80">
  <tr className="border-b border-[#2a3d66]">
    <th className="p-2 text-left">Month</th>
    <th className="p-2">Payment</th>
    <th className="p-2">Principal</th>
    <th className="p-2">Interest</th>
    <th className="p-2">Balance</th>
  </tr>
</thead>
          <tbody>
            {schedule.map((row) => (
              <tr key={row.month} className="border-t border-[#1e2d52] text-sm hover:bg-[#0f1c36]">
                <td className="p-2 text-left">{row.month}</td>
                <td className="p-2">{fmt(row.payment)}</td>
                <td className="p-2">{fmt(row.principal)}</td>
                <td className="p-2">{fmt(row.interest)}</td>
                <td className="p-2">{fmt(row.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}