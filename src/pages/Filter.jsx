import Dashboard from "../components/Dashboard.jsx";
import { useUser } from "../hooks/useUser.jsx";
import { Search, SlidersHorizontal, ArrowUpDown, Calendar, Tag, TrendingUp, TrendingDown, Inbox } from "lucide-react";
import { useState, useEffect } from "react";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import toast from "react-hot-toast";
import TransactionInfoCard from "../components/TransactionInfoCard.jsx";
import moment from "moment";

/* ─── Styles ────────────────────────────────────────────────────────────────── */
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
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "1rem",
    marginBottom: "2rem",
  },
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
  typeToggle: {
    display: "flex",
    background: "#f3f4f6",
    borderRadius: "10px",
    padding: "4px",
    gap: "4px",
  },
  typeBtn: (active, color) => ({
    display: "flex",
    alignItems: "center",
    gap: "0.35rem",
    padding: "0.45rem 1.1rem",
    borderRadius: "8px",
    border: "none",
    fontSize: "0.85rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
    background: active ? color : "transparent",
    color: active ? "#fff" : "#6b7280",
    boxShadow: active ? `0 3px 10px ${color}55` : "none",
  }),
  filterCard: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "1.5rem",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    border: "1px solid rgba(0,0,0,0.05)",
    marginBottom: "1.25rem",
  },
  filterCardHeader: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
    marginBottom: "1.5rem",
  },
  filterCardIcon: {
    width: "34px",
    height: "34px",
    borderRadius: "9px",
    background: "linear-gradient(135deg, #4f46e5, #7c3aed)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  filterCardTitle: {
    fontSize: "1rem",
    fontWeight: 650,
    color: "#111827",
    letterSpacing: "-0.01em",
  },
  fieldWrap: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    display: "flex",
    alignItems: "center",
    gap: "0.3rem",
    fontSize: "0.72rem",
    fontWeight: 700,
    color: "#6b7280",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    marginBottom: "0.45rem",
  },
  input: {
    width: "100%",
    border: "1.5px solid #e5e7eb",
    borderRadius: "10px",
    padding: "0.62rem 0.9rem",
    fontSize: "0.875rem",
    color: "#111827",
    background: "#fafafa",
    outline: "none",
    transition: "border-color 0.18s ease, box-shadow 0.18s ease",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },
  searchRow: {
    display: "flex",
    gap: "0.6rem",
    alignItems: "center",
  },
  searchInput: {
    flex: 1,
    border: "1.5px solid #e5e7eb",
    borderRadius: "10px",
    padding: "0.62rem 0.9rem",
    fontSize: "0.875rem",
    color: "#111827",
    background: "#fafafa",
    outline: "none",
    transition: "border-color 0.18s ease, box-shadow 0.18s ease",
    fontFamily: "inherit",
    minWidth: 0,
  },
  searchBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "0.4rem",
    background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "0.62rem 1.3rem",
    fontSize: "0.875rem",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(79,70,229,0.35)",
    transition: "transform 0.18s ease, box-shadow 0.18s ease",
    whiteSpace: "nowrap",
    flexShrink: 0,
  },
  resultsCard: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "1.5rem",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    border: "1px solid rgba(0,0,0,0.05)",
  },
  resultsHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.25rem",
  },
  resultsTitle: {
    fontSize: "1rem",
    fontWeight: 650,
    color: "#111827",
    letterSpacing: "-0.01em",
  },
  resultsBadge: (color) => ({
    fontSize: "0.7rem",
    fontWeight: 600,
    padding: "0.2rem 0.6rem",
    borderRadius: "99px",
    background: color + "18",
    color: color,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  }),
  emptyState: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "3.5rem 1rem",
    gap: "0.6rem",
  },
  emptyIcon: {
    width: "54px",
    height: "54px",
    borderRadius: "14px",
    background: "#f3f4f6",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "0.25rem",
  },
  emptyText: {
    fontSize: "0.95rem",
    fontWeight: 600,
    color: "#374151",
    textAlign: "center",
  },
  emptySubText: {
    fontSize: "0.8rem",
    color: "#9ca3af",
    textAlign: "center",
    maxWidth: "280px",
  },
  loadingWrap: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "3.5rem 1rem",
    gap: "1rem",
    color: "#6b7280",
  },
  spinner: {
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    border: "3px solid #e5e7eb",
    borderTop: "3px solid #6366f1",
    animation: "spin 0.8s linear infinite",
  },
  divider: {
    height: "1px",
    background: "#f3f4f6",
    margin: "0.35rem 0",
  },
};

/* ─── Focus input ───────────────────────────────────────────────────────────── */
const FocusInput = ({ as: Comp = "input", style, ...props }) => {
  const [focused, setFocused] = useState(false);
  return (
    <Comp
      style={{
        ...style,
        borderColor: focused ? "#6366f1" : "#e5e7eb",
        boxShadow: focused ? "0 0 0 3px rgba(99,102,241,0.12)" : "none",
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      {...props}
    />
  );
};

/* ─── Main ──────────────────────────────────────────────────────────────────── */
const Filter = () => {
  useUser();
  const [type, setType] = useState("income");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [keyword, setKeyword] = useState("");
  const [sortField, setSortField] = useState("date");
  const [sortOrder, setSortOrder] = useState("asc");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [searchHover, setSearchHover] = useState(false);

  useEffect(() => {
    const id = "filter-styles";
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
        .flt-fadein   { animation: fadeUp 0.45s ease both; }
        .flt-fadein-1 { animation-delay: 0.05s; }
        .flt-fadein-2 { animation-delay: 0.14s; }
        .flt-result   { animation: fadeUp 0.35s ease both; }

        /* 4 equal cols on ≥768 px, keyword stays full-width */
        @media (min-width: 768px) {
          .flt-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
        .flt-keyword { grid-column: 1 / -1; }

        select.flt-select {
          appearance: none;
          -webkit-appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2.5'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 0.8rem center;
          padding-right: 2.2rem !important;
          cursor: pointer;
        }
        .flt-select:focus {
          border-color: #6366f1 !important;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.12) !important;
          outline: none;
        }
      `;
      document.head.appendChild(tag);
    }
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    try {
      const response = await axiosConfig.post(API_ENDPOINTS.APPLY_FILTERS, {
        type, startDate, endDate, keyword, sortField, sortOrder,
      });
      setTransactions(response.data);
    } catch (error) {
      console.error("Failed to fetch transactions:", error);
      toast.error(error.message || "Failed to fetch transactions.");
    } finally {
      setLoading(false);
    }
  };

  const badgeColor = type === "income" ? "#059669" : "#dc2626";

  return (
    <Dashboard activeMenu="Filters">
      <div style={styles.page}>
        <div style={styles.container}>

          {/* ── Header ── */}
          <div style={styles.header} className="flt-fadein">
            <div>
              <div style={styles.greeting}>Explore 🔍</div>
              <h1 style={styles.title}>Filter Transactions</h1>
            </div>
            <div style={styles.typeToggle}>
              <button style={styles.typeBtn(type === "income", "#059669")} onClick={() => setType("income")} type="button">
                <TrendingUp size={14} /> Income
              </button>
              <button style={styles.typeBtn(type === "expense", "#dc2626")} onClick={() => setType("expense")} type="button">
                <TrendingDown size={14} /> Expense
              </button>
            </div>
          </div>

          {/* ── Filter Card ── */}
          <div className="flt-fadein flt-fadein-1" style={styles.filterCard}>
            <div style={styles.filterCardHeader}>
              <div style={styles.filterCardIcon}>
                <SlidersHorizontal size={16} color="#fff" />
              </div>
              <span style={styles.filterCardTitle}>Filter Options</span>
            </div>

            <form onSubmit={handleSearch}>
              {/*
                Mobile  : 2 cols  →  [StartDate] [EndDate]
                                     [SortBy]    [Order]
                                     [Keyword + Apply button — full width]
                Tablet+ : 4 cols  →  [StartDate] [EndDate] [SortBy] [Order]
                                     [Keyword + Apply button — full width]
              */}
              <div
                className="flt-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "1rem 1.25rem",
                }}
              >
                {/* Start Date */}
                <div style={styles.fieldWrap}>
                  <label style={styles.label} htmlFor="startdate">
                    <Calendar size={11} /> Start Date
                  </label>
                  <FocusInput
                    style={styles.input}
                    value={startDate}
                    id="startdate"
                    type="date"
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>

                {/* End Date */}
                <div style={styles.fieldWrap}>
                  <label style={styles.label} htmlFor="enddate">
                    <Calendar size={11} /> End Date
                  </label>
                  <FocusInput
                    style={styles.input}
                    value={endDate}
                    id="enddate"
                    type="date"
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>

                {/* Sort By */}
                <div style={styles.fieldWrap}>
                  <label style={styles.label} htmlFor="sortfield">
                    <Tag size={11} /> Sort By
                  </label>
                  <select
                    value={sortField}
                    id="sortfield"
                    className="flt-select"
                    style={styles.input}
                    onChange={(e) => setSortField(e.target.value)}
                  >
                    <option value="date">Date</option>
                    <option value="amount">Amount</option>
                    <option value="category">Category</option>
                  </select>
                </div>

                {/* Order */}
                <div style={styles.fieldWrap}>
                  <label style={styles.label} htmlFor="sortorder">
                    <ArrowUpDown size={11} /> Order
                  </label>
                  <select
                    value={sortOrder}
                    id="sortorder"
                    className="flt-select"
                    style={styles.input}
                    onChange={(e) => setSortOrder(e.target.value)}
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </select>
                </div>

                {/* Keyword + Apply — always full width */}
                <div className="flt-keyword" style={styles.fieldWrap}>
                  <label style={styles.label} htmlFor="keyword">
                    <Search size={11} /> Search Keyword
                  </label>
                  <div style={styles.searchRow}>
                    <FocusInput
                      style={styles.searchInput}
                      value={keyword}
                      id="keyword"
                      type="text"
                      placeholder="Search by name, category…"
                      onChange={(e) => setKeyword(e.target.value)}
                    />
                    <button
                      type="submit"
                      style={{
                        ...styles.searchBtn,
                        transform: searchHover ? "translateY(-2px)" : "translateY(0)",
                        boxShadow: searchHover
                          ? "0 8px 20px rgba(79,70,229,0.45)"
                          : "0 4px 14px rgba(79,70,229,0.35)",
                      }}
                      onMouseEnter={() => setSearchHover(true)}
                      onMouseLeave={() => setSearchHover(false)}
                    >
                      <Search size={15} />
                      Apply Filters
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* ── Results Card ── */}
          <div className="flt-fadein flt-fadein-2" style={styles.resultsCard}>
            <div style={styles.resultsHeader}>
              <span style={styles.resultsTitle}>Transactions</span>
              {transactions.length > 0 && (
                <span style={styles.resultsBadge(badgeColor)}>
                  {transactions.length} found
                </span>
              )}
            </div>

            {loading && (
              <div style={styles.loadingWrap}>
                <div style={styles.spinner} />
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Searching transactions…</span>
              </div>
            )}

            {!loading && !searched && (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}><SlidersHorizontal size={24} color="#9ca3af" /></div>
                <span style={styles.emptyText}>No filters applied yet</span>
                <span style={styles.emptySubText}>Set your filters above and click "Apply Filters" to see results</span>
              </div>
            )}

            {!loading && searched && transactions.length === 0 && (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}><Inbox size={24} color="#9ca3af" /></div>
                <span style={styles.emptyText}>No transactions found</span>
                <span style={styles.emptySubText}>Try adjusting your filters or broadening the date range</span>
              </div>
            )}

            {!loading && transactions.map((transaction, index) => (
              <div key={transaction.id} className="flt-result" style={{ animationDelay: `${index * 0.04}s` }}>
                <TransactionInfoCard
                  title={transaction.name}
                  icon={transaction.icon}
                  date={moment(transaction.date).format("Do MMM YYYY")}
                  amount={transaction.amount}
                  type={type}
                  hideDeleteBtn
                />
                {index < transactions.length - 1 && <div style={styles.divider} />}
              </div>
            ))}
          </div>

        </div>
      </div>
    </Dashboard>
  );
};

export default Filter;