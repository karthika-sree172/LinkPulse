import { useEffect, useState } from "react";

import PageHeader from "../../components/PageHeader/PageHeader";
import StatsCard from "../../components/StatsCard/StatsCard";
import URLTable from "../../components/Table/URLTable";

import {
  getDashboardSummary,
  getUserUrls,
} from "../../services/urlService";

const Dashboard = () => {
  const [summary, setSummary] = useState({
    totalUrls: 0,
    totalClicks: 0,
    todaysClicks: 0,
    activeLinks: 0,
  });

  const [urls, setUrls] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const dashboardData =
        await getDashboardSummary();

      const urlsData =
        await getUserUrls();

      setSummary(
        dashboardData.summary
      );

      setUrls(
        urlsData.urls
      );
    } catch (error) {
      console.error(
        "Dashboard Error:",
        error
      );
    }
  };

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back! Here's what's happening with your links today."
      />

      <div className="stats-grid">
        <StatsCard
          title="Total URLs"
          value={summary.totalUrls}
          subtitle="All created links"
        />

        <StatsCard
          title="Total Clicks"
          value={summary.totalClicks}
          subtitle="Across all links"
        />

        <StatsCard
          title="Today's Clicks"
          value={summary.todaysClicks}
          subtitle="Clicks today"
        />

        <StatsCard
          title="Active Links"
          value={summary.activeLinks}
          subtitle="Links with clicks"
        />
      </div>

      <URLTable urls={urls} />
    </div>
  );
};

export default Dashboard;