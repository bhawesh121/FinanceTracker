import Dashboard from "../components/Dashboard.jsx";
import { useUser } from "../hooks/useUser.jsx";
import InfoCard from "../components/InfoCard.jsx";
import { Coins, Wallet, WalletCards, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { addThousandsSeparator } from "../util/util.js";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import toast from "react-hot-toast";
import RecentTransactions from "../components/RecentTransactions.jsx";
import FinanceOverview from "../components/FinanceOverview.jsx";
import Transactions from "../components/Transactions.jsx";

/* ─── Inline styles as a JS object map ─────────────────────────────────────── */
const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #f0f4ff 0%, #faf9ff 50%, #f0fdf4 100%)",
    fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
  },
  container: {
    maxWidth: "1280px",
    margin: "0 auto",
    padding: "2rem 1.5rem",
  },

  /* ── Header ── */
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "1rem",
    marginBottom: "2rem",
  },
  headerLeft: {},
  greeting: {
    fontSize: "0.85rem",
    fontWeight: 500,
    color: "#6b7280",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    marginBottom: "0.25rem",
  },
  title: {
    fontSize: "1.75rem",
    fontWeight: 700,
    color: "#111827",
    letterSpacing: "-0.02em",
  },
  headerActions: {
    display: "flex",
    gap: "0.75rem",
  },
  btnIncome: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    background: "linear-gradient(135deg, #059669, #047857)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "0.6rem 1.2rem",
    fontSize: "0.875rem",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(5,150,105,0.35)",
    transition: "transform 0.18s ease, box-shadow 0.18s ease",
  },
  btnExpense: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    background: "linear-gradient(135deg, #dc2626, #b91c1c)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "0.6rem 1.2rem",
    fontSize: "0.875rem",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(220,38,38,0.35)",
    transition: "transform 0.18s ease, box-shadow 0.18s ease",
  },

  /* ── Summary cards grid ── */
  cardsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "1.25rem",
    marginBottom: "2rem",
  },

  /* ── Individual summary card ── */
  card: (gradient, shadow) => ({
    background: gradient,
    borderRadius: "18px",
    padding: "1.5rem",
    color: "#fff",
    boxShadow: shadow,
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    position: "relative",
    overflow: "hidden",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "default",
  }),
  cardOrb: {
    position: "absolute",
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.08)",
    top: "-30px",
    right: "-30px",
    pointerEvents: "none",
  },
  cardOrb2: {
    position: "absolute",
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.06)",
    bottom: "12px",
    left: "16px",
    pointerEvents: "none",
  },
  cardIcon: {
    width: "44px",
    height: "44px",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.18)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  cardLabel: {
    fontSize: "0.78rem",
    fontWeight: 500,
    opacity: 0.8,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  cardValue: {
    fontSize: "1.7rem",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    lineHeight: 1,
  },
  cardCurrency: {
    fontSize: "1rem",
    opacity: 0.75,
    marginRight: "2px",
  },

  /* ── Main content grid ── */
  mainGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
    gap: "1.25rem",
  },

  /* ── Widget card ── */
  widget: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "1.5rem",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    border: "1px solid rgba(0,0,0,0.05)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  widgetHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.25rem",
  },
  widgetTitle: {
    fontSize: "1rem",
    fontWeight: 650,
    color: "#111827",
    letterSpacing: "-0.01em",
  },
  widgetBadge: (color) => ({
    fontSize: "0.7rem",
    fontWeight: 600,
    padding: "0.2rem 0.55rem",
    borderRadius: "99px",
    background: color + "18",
    color: color,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  }),

  /* ── Loading skeleton ── */
  loadingWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "60vh",
    gap: "1rem",
    color: "#6b7280",
  },
  spinner: {
    width: "36px",
    height: "36px",
    borderRadius: "50%",
    border: "3px solid #e5e7eb",
    borderTop: "3px solid #6366f1",
    animation: "spin 0.8s linear infinite",
  },
};

/* ─── Reusable SummaryCard ──────────────────────────────────────────────────── */
const SummaryCard = ({ icon, label, value, gradient, shadow, badge, badgeColor }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        ...styles.card(gradient, shadow),
        transform: hovered ? "translateY(-4px) scale(1.01)" : "translateY(0) scale(1)",
        boxShadow: hovered ? shadow.replace("0.25)", "0.45)") : shadow,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* decorative orbs */}
      <div style={styles.cardOrb} />
      <div style={styles.cardOrb2} />

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={styles.cardIcon}>{icon}</div>
        {badge && (
          <span
            style={{
              fontSize: "0.7rem",
              fontWeight: 700,
              background: "rgba(255,255,255,0.2)",
              padding: "0.2rem 0.6rem",
              borderRadius: "99px",
              backdropFilter: "blur(8px)",
            }}
          >
            {badge}
          </span>
        )}
      </div>

      <div>
        <div style={styles.cardLabel}>{label}</div>
        <div style={styles.cardValue}>
          <span style={styles.cardCurrency}>₹</span>
          {addThousandsSeparator(value || 0)}
        </div>
      </div>
    </div>
  );
};

/* ─── Widget wrapper ────────────────────────────────────────────────────────── */
const Widget = ({ title, badge, badgeColor, children }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        ...styles.widget,
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hovered
          ? "0 10px 32px rgba(0,0,0,0.12)"
          : "0 2px 12px rgba(0,0,0,0.07)",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={styles.widgetHeader}>
        <span style={styles.widgetTitle}>{title}</span>
        {badge && (
          <span style={styles.widgetBadge(badgeColor || "#6366f1")}>{badge}</span>
        )}
      </div>
      {children}
    </div>
  );
};

/* ─── Main Page ─────────────────────────────────────────────────────────────── */
const Home = () => {
  useUser();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [incomeHover, setIncomeHover] = useState(false);
  const [expenseHover, setExpenseHover] = useState(false);

  const fetchDashboardData = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.DASHBOARD_DATA);
      if (response.status === 200) setDashboardData(response.data);
    } catch (error) {
      console.error("Dashboard fetch error:", error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  /* Inject keyframe for spinner + card fade-in */
  useEffect(() => {
    const id = "home-styles";
    if (!document.getElementById(id)) {
      const tag = document.createElement("style");
      tag.id = id;
      tag.textContent = `
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(18px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .home-fadein { animation: fadeUp 0.45s ease both; }
        .home-fadein-1 { animation-delay: 0.05s; }
        .home-fadein-2 { animation-delay: 0.12s; }
        .home-fadein-3 { animation-delay: 0.19s; }
        .home-fadein-4 { animation-delay: 0.26s; }
        .home-fadein-5 { animation-delay: 0.33s; }
        .home-fadein-6 { animation-delay: 0.40s; }
        .home-fadein-7 { animation-delay: 0.47s; }
      `;
      document.head.appendChild(tag);
    }
  }, []);

  if (loading) {
    return (
      <Dashboard activeMenu="Dashboard">
        <div style={styles.loadingWrap}>
          <div style={styles.spinner} />
          <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>Loading your dashboard…</span>
        </div>
      </Dashboard>
    );
  }

  const totalBalance = dashboardData?.totalBalance || 0;
  const totalIncome  = dashboardData?.totalIncome  || 0;
  const totalExpense = dashboardData?.totalExpense  || 0;

  /* Derived health indicator */
  const savingsRate = totalIncome > 0 ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100) : 0;

  return (
    <Dashboard activeMenu="Dashboard">
      <div style={styles.page}>
        <div style={styles.container}>

          {/* ── Header ── */}
          <div style={styles.header} className="home-fadein">
            <div style={styles.headerLeft}>
              <div style={styles.greeting}>Good day 👋</div>
              <h1 style={styles.title}>Financial Dashboard</h1>
            </div>

            <div style={styles.headerActions}>
              <button
                style={{
                  ...styles.btnIncome,
                  transform: incomeHover ? "translateY(-2px)" : "translateY(0)",
                  boxShadow: incomeHover
                    ? "0 8px 20px rgba(5,150,105,0.45)"
                    : "0 4px 14px rgba(5,150,105,0.35)",
                }}
                onMouseEnter={() => setIncomeHover(true)}
                onMouseLeave={() => setIncomeHover(false)}
                onClick={() => navigate("/income")}
              >
                <ArrowUpRight size={16} />
                Add Income
              </button>

              <button
                style={{
                  ...styles.btnExpense,
                  transform: expenseHover ? "translateY(-2px)" : "translateY(0)",
                  boxShadow: expenseHover
                    ? "0 8px 20px rgba(220,38,38,0.45)"
                    : "0 4px 14px rgba(220,38,38,0.35)",
                }}
                onMouseEnter={() => setExpenseHover(true)}
                onMouseLeave={() => setExpenseHover(false)}
                onClick={() => navigate("/expense")}
              >
                <ArrowDownRight size={16} />
                Add Expense
              </button>
            </div>
          </div>

          {/* ── Summary Cards ── */}
          <div style={styles.cardsGrid}>
            <div className="home-fadein home-fadein-1">
              <SummaryCard
                icon={<WalletCards size={22} color="#fff" />}
                label="Total Balance"
                value={totalBalance}
                gradient="linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)"
                shadow="0 8px 24px rgba(79,70,229,0.35)"
                badge={savingsRate >= 0 ? `${savingsRate}% saved` : "Deficit"}
              />
            </div>

            <div className="home-fadein home-fadein-2">
              <SummaryCard
                icon={<Wallet size={22} color="#fff" />}
                label="Total Income"
                value={totalIncome}
                gradient="linear-gradient(135deg, #059669 0%, #047857 100%)"
                shadow="0 8px 24px rgba(5,150,105,0.35)"
              />
            </div>

            <div className="home-fadein home-fadein-3">
              <SummaryCard
                icon={<Coins size={22} color="#fff" />}
                label="Total Expense"
                value={totalExpense}
                gradient="linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)"
                shadow="0 8px 24px rgba(220,38,38,0.35)"
              />
            </div>
          </div>

          {/* ── Main Widgets ── */}
          <div style={styles.mainGrid}>

            <div className="home-fadein home-fadein-4">
              <Widget title="Recent Transactions" badge="Live" badgeColor="#6366f1">
                <RecentTransactions
                  transactions={dashboardData?.recentTransactions}
                  onMore={() => navigate("/expense")}
                />
              </Widget>
            </div>

            <div className="home-fadein home-fadein-5">
              <Widget title="Financial Overview" badge="Summary" badgeColor="#0891b2">
                <FinanceOverview
                  totalBalance={totalBalance}
                  totalIncome={totalIncome}
                  totalExpense={totalExpense}
                />
              </Widget>
            </div>

            <div className="home-fadein home-fadein-6">
              <Widget title="Recent Expenses" badge="Top 5" badgeColor="#dc2626">
                <Transactions
                  transactions={dashboardData?.recent5Expenses || []}
                  onMore={() => navigate("/expense")}
                  type="expense"
                  title="Recent Expenses"
                />
              </Widget>
            </div>

            <div className="home-fadein home-fadein-7">
              <Widget title="Recent Incomes" badge="Top 5" badgeColor="#059669">
                <Transactions
                  transactions={dashboardData?.recent5Incomes || []}
                  onMore={() => navigate("/income")}
                  type="income"
                  title="Recent Incomes"
                />
              </Widget>
            </div>

          </div>
        </div>
      </div>
    </Dashboard>
  );
};

export default Home;