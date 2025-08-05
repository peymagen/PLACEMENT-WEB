import React, { useEffect, useState } from "react";
import styles from "./Dashboard.module.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";
import {
  useGetCollegeDashboardQuery,
  useGetCompanyDashboardQuery,
} from "../../store/services/user.api";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { Branch } from "../../globalValue";
import { useGetJobsQuery } from "../../store/services/job.api";
import { useGetRecentPlacedQuery } from "../../store/services/jobApply.api";
import type { PieLabelProps } from "recharts/types/polar/Pie";
import { useGetUpcomingQuery } from "../../store/services/event.api";
import { useGetRecentQuery } from "../../store/services/news.api";

const COLORS = ["#22c55e", "#3b82f6", "#ef4444"];

const Dashboard: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user) as IUser;
  console.log(user);
  const [data, setData] = useState<DashboardData>();

  const { data: collegeData, isLoading: collegeLoading } =
    useGetCollegeDashboardQuery(undefined);

  const { data: companyData, isLoading: companyLoading } =
    useGetCompanyDashboardQuery(undefined);

  const { data: recentNews, isLoading: recentLoading } =
    useGetRecentQuery(undefined);

  const { data: recentJob, isLoading: jobLoading } = useGetJobsQuery({
    limit: 3,
  });

  const { data: upcomingEvent, isLoading: upcomingLoading } =
    useGetUpcomingQuery(undefined);

  const { data: recentPlaced, isLoading: placedLoading } =
    useGetRecentPlacedQuery({
      limit: 3,
    });

  useEffect(() => {
    if (!collegeLoading && !companyLoading) {
      setData(user.role === "COMPANY" ? companyData.data : collegeData.data);
    }
  }, [collegeData, collegeLoading, companyData, companyLoading, user.role]);

  const placementData = Object.entries(Branch).map(([abbr]) => {
    const found = data?.department.find((d) => d.branch === abbr);
    return {
      name: abbr,
      placed: found ? found.total : 0,
    };
  });
  const formatLabel = (key: string) =>
    key
      .replace(/([A-Z])/g, " $1") // insert space before capital letters
      .trim() // remove trailing space
      .replace(/^./, (s) => s.toUpperCase()); // capitalize first letter

  const statusData = Object.entries(data?.status || {}).map(([key, value]) => ({
    name: formatLabel(key),
    value,
  }));

  const renderLabel = (props: PieLabelProps) => {
    const { name, value } = props;
    return `${name} (${value})`;
  };

  const getLast6Months = () => {
    const result = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const month = (date.getMonth() + 1).toString().padStart(2, "0"); // month as "01" to "12"
      const year = date.getFullYear();
      const monthKey = `${year}-${month}`; // "06-2025"
      const monthLabel = date.toLocaleString("default", { month: "short" }); // "Jun"
      result.push({ key: monthKey, label: `${year}-${monthLabel}` });
    }
    return result;
  };

  const monthlyTrend = getLast6Months().map(({ key, label }) => {
    const found = data && data?.monthly.find((item) => item.month === key);
    return {
      month: label,
      placed: found ? found.total : 0,
    };
  });

  return (
    <div className={styles.container}>
      {/* Stat Cards */}
      <div className={styles.cardGrid}>
        {data &&
          data?.stats &&
          Object.entries(data.stats).map(([key, value], i) => (
            <div className={styles.statCard} key={i}>
              <h2 className={styles.statValue}>{value}</h2>
              <p className={styles.statTitle}>
                {formatLabel(key)} {/* Capitalize first letter */}
              </p>
            </div>
          ))}
      </div>
      {/* Events & News Section */}
      {user.role !== "COMPANY" && (
        <div className={styles.row}>
          <div className={styles.marqueeBox}>
            <h3>Upcoming Events</h3>
            <div className={styles.marqueeContainer}>
              <div className={styles.marqueeTrack}>
                {!upcomingLoading &&
                  upcomingEvent.data.length > 0 &&
                  upcomingEvent.data.map((event: IEvent, index: number) => (
                    <div key={index} className={styles.newsCard}>
                      <img
                        src={event.image.toString()}
                        alt={event.title}
                        className={styles.newsImage}
                      />
                      <div className={styles.newsContent}>
                        <div className={styles.newsTitle}>{event.title}</div>
                        <div className={styles.newsDesc}>
                          {event.description}
                        </div>
                        <div className={styles.newsMeta}>
                          📅 {event.eventDate} | 📍 {event.location}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
          <div className={styles.marqueeBox}>
            <h3>Recent News</h3>
            <div className={styles.marqueeContainer}>
              <div className={styles.marqueeTrack}>
                {!recentLoading &&
                  recentNews.data.length > 0 &&
                  recentNews.data.map((news: INews, index: number) => (
                    <div key={index} className={styles.newsCardrow}>
                      <img
                        src={news.image.toString()}
                        alt={news.title}
                        className={styles.newsImagemin}
                      />
                      <div className={styles.newsContent}>
                        <div className={styles.newsTitle}>{news.title}</div>
                        <div className={styles.newsDesc}>{news.content}</div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Charts Section */}
      <div className={styles.chartRow}>
        <div className={styles.chartCardWide}>
          <h3>Placements by Department</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={placementData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="placed" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.chartCard}>
          <h3>Placement Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label={renderLabel}
                labelLine={false}
              >
                {statusData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Line Chart */}
      <div className={styles.chartCardWide}>
        <h3>Monthly Placement Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyTrend}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="placed"
              stroke="#22c55e"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Tables */}
      <div className={styles.tableRow}>
        {user.role !== "COMPANY" && !jobLoading && (
          <div className={styles.tableCard}>
            <h3>Recent Jobs</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Designation</th>
                  <th>Vacancies</th>
                </tr>
              </thead>
              <tbody>
                {recentJob?.data.map((c: IJob) => (
                  <tr key={c.id}>
                    <td>{c.title}</td>
                    <td>{c.designation}</td>
                    <td>{c.tentative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {user.role !== "COMPANY" && !placedLoading && (
          <div className={styles.tableCard}>
            <h3>Recently Placed Students</h3>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Position</th>
                  <th>Company</th>
                </tr>
              </thead>
              <tbody>
                {recentPlaced?.data.map(
                  (s: { [x: string]: string }, i: number) => (
                    <tr key={i}>
                      <td>{s.name}</td>
                      <td>{s.position}</td>
                      <td>{s.company}</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
