const ReportHeader = () => {
  return (
    <div className="report-header">
      <div className="report-title">
        <h1>My Performance</h1>
        <p>Monitor your sales performance.</p>
      </div>

      <div className="report-buttons">
        <button className="export-btn">Export Report</button>
        <button className="filter-btn">This Month</button>
      </div>
    </div>
  );
};

export default ReportHeader;