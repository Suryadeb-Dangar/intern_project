const ImpactAnalysis = () => {
  return (
    <div className="impact-card">
      <h2>Impact Analysis</h2>
      <p>Contribution by core initiatives</p>

      <div className="progress-item">
        <span>Alpha Strike Core</span>
        <progress value="40" max="100"></progress>
      </div>

      <div className="progress-item">
        <span>Market Liquidity</span>
        <progress value="28" max="100"></progress>
      </div>

      <div className="progress-item">
        <span>Internal Audit Tool</span>
        <progress value="18" max="100"></progress>
      </div>

      <div className="progress-item">
        <span>Client Relations</span>
        <progress value="12" max="100"></progress>
      </div>

      <div className="milestone-box">
        <h4>KEY MILESTONE ACHIEVED</h4>

        <p>
          Completed Alpha Strike phase 3 integration
          two weeks early.
        </p>
      </div>
    </div>
  );
};

export default ImpactAnalysis;