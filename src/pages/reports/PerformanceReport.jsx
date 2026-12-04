import { useContext } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import "../../styles/dashboard.css";
import ReportHeader from "../../components/performanceReport/ReportHeader";
import MetricsCards from "../../components/performanceReport/MetricsCards";
import PeerBenchmark from "../../components/performanceReport/PeerBenchmark";
import ImpactAnalysis from "../../components/performanceReport/ImpactAnalysis";
import FeedbackSection from "../../components/performanceReport/FeedbackSection";
import ReportFooter from "../../components/performanceReport/ReportFooter";

const PerformanceReport = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className={`performance-report ${darkMode ? "dark" : ""}`}>
      <ReportHeader />

      <MetricsCards />

      <div className="report-grid">
        <PeerBenchmark />
        <ImpactAnalysis />
      </div>

      <FeedbackSection />

      <ReportFooter />
    </div>
  );
};

export default PerformanceReport;
