import { useEffect, useState } from "react";
import PageHeader from "../../components/PageHeader/PageHeader";
import StatsCard from "../../components/StatsCard/StatsCard";

import { getUserUrls } from "../../services/urlService";
import { getAnalytics } from "../../services/analyticService";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const Analytics = () => {
  const [urls, setUrls] = useState([]);
  const [selectedCode, setSelectedCode] =
    useState("");

  const [analytics, setAnalytics] =
    useState(null);

  const [chartData, setChartData] =
    useState([]);

  useEffect(() => {
    loadUrls();
  }, []);

  useEffect(() => {
    if (selectedCode) {
      loadAnalytics(selectedCode);
    }
  }, [selectedCode]);

  const loadUrls = async () => {
    try {
      const response =
        await getUserUrls();

      setUrls(response.urls);

      if (
        response.urls &&
        response.urls.length > 0
      ) {
        setSelectedCode(
          response.urls[0].shortCode
        );
      }
    } catch (error) {
      console.error(error);
    }
  };

  const loadAnalytics = async (
    shortCode
  ) => {
    try {
      const response =
        await getAnalytics(
          shortCode
        );

      const analyticsData =
        response.analytics;

      setAnalytics(
        analyticsData
      );

      const grouped = {};

      analyticsData.recentVisits?.forEach(
        (visit) => {
          const date =
            new Date(
              visit.visitedAt
            ).toLocaleDateString();

          grouped[date] =
            (grouped[date] || 0) + 1;
        }
      );

      const formatted =
        Object.keys(grouped).map(
          (date) => ({
            date,
            clicks:
              grouped[date],
          })
        );

      setChartData(
        formatted
      );
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <PageHeader
        title="Analytics Overview"
        subtitle="Track performance of your links and audience insights."
      />

      <div
        style={{
          marginBottom: "20px",
        }}
      >
        <select
          value={selectedCode}
          onChange={(e) =>
            setSelectedCode(
              e.target.value
            )
          }
          style={{
            padding: "12px",
            borderRadius: "10px",
            border:
              "1px solid #ddd",
            minWidth: "320px",
          }}
        >
          {urls.map((url) => (
            <option
              key={url._id}
              value={
                url.shortCode
              }
            >
              {url.originalUrl}
            </option>
          ))}
        </select>
      </div>

      <div className="stats-grid">
        <StatsCard
          title="Total Clicks"
          value={
            analytics?.clicks ||
            0
          }
          subtitle="Tracked clicks"
        />

        <StatsCard
          title="Short Code"
          value={
            analytics?.shortCode ||
            "-"
          }
          subtitle="Selected URL"
        />

        <StatsCard
          title="Last Visit"
          value={
            analytics?.lastVisited
              ? new Date(
                  analytics.lastVisited
                ).toLocaleDateString()
              : "No Visits"
          }
          subtitle="Latest activity"
        />

        <StatsCard
          title="Recent Visits"
          value={
            analytics
              ?.recentVisits
              ?.length || 0
          }
          subtitle="Stored visits"
        />
      </div>

      <div className="analytics-grid">
        <div className="chart-card">
          <h3>
            Daily Click Trend
          </h3>

          <div
            style={{
              width: "100%",
              height: 300,
            }}
          >
            <ResponsiveContainer>
  <AreaChart data={chartData}>
    <defs>
      <linearGradient
        id="colorClicks"
        x1="0"
        y1="0"
        x2="0"
        y2="1"
      >
        <stop
          offset="5%"
          stopColor="#8BBF8A"
          stopOpacity={0.8}
        />

        <stop
          offset="95%"
          stopColor="#8BBF8A"
          stopOpacity={0}
        />
      </linearGradient>
    </defs>

    <CartesianGrid
      strokeDasharray="3 3"
    />

    <XAxis
      dataKey="date"
    />

    <YAxis />

    <Tooltip />

    <Area
      type="monotone"
      dataKey="clicks"
      stroke="#8BBF8A"
      strokeWidth={3}
      fillOpacity={1}
      fill="url(#colorClicks)"
    />
  </AreaChart>
</ResponsiveContainer>
          </div>
        </div>

        <div className="top-links-card">
          <h3>
            Recent Visits
          </h3>

          <ul>
            {analytics?.recentVisits?.map(
              (
                visit,
                index
              ) => (
                <li
                  key={index}
                >
                  {new Date(
                    visit.visitedAt
                  ).toLocaleString()}
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Analytics;