const FeedbackSection = () => {
  return (
    <div className="feedback-section">
      <h2>360-Degree Feedback</h2>
      <p>
        Consolidated qualitative insights from primary organizational nodes.
      </p>

      <div className="feedback-grid">

        <div className="feedback-card">
          <div className="feedback-top">
            <h3>👥 Peers</h3>
            <span className="positive">POSITIVE</span>
          </div>

          <div className="quote-box">
            "Alex consistently elevates the technical standard of the team
            through meticulous peer reviews."
          </div>

          <div className="quote-box">
            "Collaborative spirit is high, though deadline pressure can
            sometimes impact communication clarity."
          </div>
        </div>

        <div className="feedback-card">
          <div className="feedback-top">
            <h3>👨‍💼 Subordinates</h3>
            <span className="very-positive">VERY POSITIVE</span>
          </div>

          <div className="quote-box">
            "A strong mentor who provides actionable feedback and clear career
            progression pathways."
          </div>

          <div className="quote-box">
            "Empowers team members to take ownership while providing a safety
            net."
          </div>
        </div>

        <div className="feedback-card">
          <div className="feedback-top">
            <h3>🧑‍💼 Supervisors</h3>
            <span className="excellent">EXCELLENT</span>
          </div>

          <div className="quote-box">
            "Alex demonstrates a rare balance of technical maturity and
            strategic foresight."
          </div>

          <div className="quote-box">
            "Consistently hits OKRs and identifies operational efficiencies."
          </div>
        </div>

      </div>
    </div>
  );
};

export default FeedbackSection;