import Papa from "papaparse";

const LOCAL_CSV_PATH = "/data/budget.csv";
const LOCAL_STATE_CSV_PATH = "/data/state_budget.csv";
const LOCAL_MONTHLY_CSV_PATH = "/data/monthly_budget.csv";

export async function fetchMinistryBudget() {
  const res = await fetch(LOCAL_CSV_PATH);
  const text = await res.text();
  const parsed = Papa.parse(text, { header: true });
  return parsed.data
    .filter(row => row['Ministry/Department'] && row['Budget Estimates 2024-2025'])
    .map(row => ({
      department: row['Ministry/Department'] || row['Ministry'] || "Unknown",
      ministry: row['Ministry'] || row['Ministry/Department'] || "Unknown",
      allocated: Number(row['Budget Estimates 2024-2025']) || 0,
      spent: Number(row['Revised Estimates 2023-2024']) || 0,
      percentage: row['Utilization (%)']
        ? parseFloat(row['Utilization (%)'])
        : (Number(row['Revised Estimates 2023-2024']) / Number(row['Budget Estimates 2024-2025'])) * 100,
      trend: "stable"
    }));
}

export async function getMonthlyData() {
  const res = await fetch(LOCAL_MONTHLY_CSV_PATH);
  const text = await res.text();
  const parsed = Papa.parse(text, { header: true });
  return parsed.data
    .filter(row => row.Month && row.Allocated)
    .map(row => ({
      month: row.Month,
      allocated: Number(row.Allocated),
      spent: Number(row.Spent)
    }));
}

export async function fetchStateBudget() {
  const res = await fetch(LOCAL_STATE_CSV_PATH);
  const text = await res.text();
  const parsed = Papa.parse(text, { header: true });
  return parsed.data
    .filter(row => row.State && row.Allocated)
    .map(row => ({
      state: row.State || "Unknown",
      allocated: Number(row.Allocated) || 0,
      spent: Number(row.Spent) || 0,
      percentage: row['Utilization (%)']
        ? parseFloat(row['Utilization (%)'])
        : (Number(row.Spent) / Number(row.Allocated)) * 100
    }));
}
