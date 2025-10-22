import { useState, useEffect } from 'react';
import { fetchMinistryBudget, fetchStateBudget, getMonthlyData } from './services/indianGovAPI';
import Header from './components/Header.jsx';
import StatsSummary from './components/StatsSummary.jsx';
import Filters from './components/Filters.jsx';
import BudgetChart from './components/charts/BudgetChart.jsx';
import MonthlyTrend from './components/charts/MonthlyTrend.jsx';
import DepartmentCard from './components/DepartmentCard.jsx';
import StateTable from './components/StateTable.jsx';
import Insights from './components/Insights.jsx';
import Footer from './components/Footer.jsx';
import Loading from './components/Loading.jsx';
import EmptyState from './components/EmptyState.jsx';
import DownloadReportButton from './components/DownloadReportButton.jsx';

function App() {
  const [budgetData, setBudgetData] = useState([]);
  const [monthlyData, setMonthlyData] = useState([]);
  const [stateData, setStateData] = useState([]);
  const [selectedDept, setSelectedDept] = useState('All');
  const [chartType, setChartType] = useState('bar');
  const [viewMode, setViewMode] = useState('ministry');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('allocated');
  const [sortDir, setSortDir] = useState('desc');
  const [topN, setTopN] = useState(8);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const ministryData = await fetchMinistryBudget();
        const stateBudgetData = await fetchStateBudget();
        const monthly = await getMonthlyData();
        setBudgetData(Array.isArray(ministryData) ? ministryData : []);
        setStateData(Array.isArray(stateBudgetData) ? stateBudgetData : []);
        setMonthlyData(Array.isArray(monthly) ? monthly : []);
      } catch (error) {
        console.error('Error loading data:', error);
        setBudgetData([]);
        setStateData([]);
        setMonthlyData([]);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const baseData = selectedDept === 'All' ? budgetData : budgetData.filter(d => d.department === selectedDept);
  const searchedData = search
    ? baseData.filter(d => (d.department || '').toLowerCase().includes(search.toLowerCase()))
    : baseData;
  const sortedData = [...searchedData].sort((a, b) => {
    const util = (x) => (x.allocated ? (x.spent / x.allocated) * 100 : 0);
    const va = sortBy === 'allocated' ? a.allocated : sortBy === 'spent' ? a.spent : util(a);
    const vb = sortBy === 'allocated' ? b.allocated : sortBy === 'spent' ? b.spent : util(b);
    return sortDir === 'asc' ? va - vb : vb - va;
  });

  const filteredData = sortedData;

  const displayData = viewMode === 'ministry' ? filteredData : stateData;

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8 sm:space-y-10">
        <StatsSummary data={budgetData} />

        <Filters
          viewMode={viewMode}
          setViewMode={setViewMode}
          selectedDept={selectedDept}
          setSelectedDept={setSelectedDept}
          budgetData={budgetData}
          chartType={chartType}
          setChartType={setChartType}
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          sortDir={sortDir}
          setSortDir={setSortDir}
          topN={topN}
          setTopN={setTopN}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <BudgetChart
            chartType={chartType}
            displayData={displayData}
            monthlyData={monthlyData}
            viewMode={viewMode}
            topN={topN}
          />

          <MonthlyTrend monthlyData={monthlyData} />
        </div>

        {viewMode === 'ministry' ? (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Ministry-wise Budget Details (मंत्रालय-वार बजट विवरण)</h2>
              <DownloadReportButton data={filteredData} fileName="ministry_report.csv" />
            </div>
            {filteredData.length === 0 ? (
              <EmptyState title="No ministry data" subtitle="Try changing filters or reload." />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredData.map((dept, index) => (
                  <DepartmentCard key={index} dept={dept} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {stateData.length === 0 ? (
              <EmptyState title="No state data" subtitle="Try switching back to ministry view or reload." />)
            : (<StateTable stateData={stateData} />)}
          </>
        )}

        <Insights />
      </main>

      <Footer />
    </div>
  );
}

export default App;
