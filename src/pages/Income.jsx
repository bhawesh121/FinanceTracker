import Dashboard from "../components/Dashboard.jsx";
import { useUser } from "../hooks/useUser.jsx";
import { useEffect, useState } from "react";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import toast from "react-hot-toast";
import IncomeList from "../components/IncomeList.jsx";
import Modal from "../components/Modal.jsx";
import { Plus, TrendingUp, Wallet, Download, Mail } from "lucide-react";
import AddIncomeForm from "../components/AddIncomeForm.jsx";
import DeleteAlert from "../components/DeleteAlert.jsx";
import IncomeOverview from "../components/IncomeOverview.jsx";
import { addThousandsSeparator } from "../util/util.js";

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

  /* ── Header ── */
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
  headerActions: {
    display: "flex",
    gap: "0.75rem",
    flexWrap: "wrap",
  },

  /* ── Buttons ── */
  btnPrimary: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    background: "linear-gradient(135deg, #059669 0%, #047857 100%)",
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
  btnSecondary: (color, shadow) => ({
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    background: "#ffffff",
    color: color,
    border: `1.5px solid ${color}30`,
    borderRadius: "10px",
    padding: "0.55rem 1.1rem",
    fontSize: "0.875rem",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: `0 2px 8px ${shadow}`,
    transition: "transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease",
  }),

  /* ── Stat Pills ── */
  statsRow: {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
    marginBottom: "1.75rem",
  },
  statPill: (gradient, shadow) => ({
    background: gradient,
    borderRadius: "14px",
    padding: "1rem 1.5rem",
    color: "#fff",
    boxShadow: shadow,
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    minWidth: "180px",
    flex: "1 1 180px",
    position: "relative",
    overflow: "hidden",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
    cursor: "default",
  }),
  statOrb: {
    position: "absolute",
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.1)",
    top: "-20px",
    right: "-20px",
    pointerEvents: "none",
  },
  statIcon: {
    width: "38px",
    height: "38px",
    borderRadius: "10px",
    background: "rgba(255,255,255,0.18)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  statLabel: {
    fontSize: "0.72rem",
    fontWeight: 500,
    opacity: 0.8,
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  statValue: {
    fontSize: "1.35rem",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    lineHeight: 1,
  },

  /* ── Widgets ── */
  widget: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "1.5rem",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    border: "1px solid rgba(0,0,0,0.05)",
    transition: "box-shadow 0.2s ease",
    marginBottom: "1.25rem",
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
  widgetBadge: {
    fontSize: "0.7rem",
    fontWeight: 600,
    padding: "0.2rem 0.55rem",
    borderRadius: "99px",
    background: "#05966918",
    color: "#059669",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  },

  /* ── Loading ── */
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
    borderTop: "3px solid #059669",
    animation: "spin 0.8s linear infinite",
  },
};

/* ─── Stat Pill ─────────────────────────────────────────────────────────────── */
const StatPill = ({ icon, label, value, gradient, shadow }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      style={{
        ...styles.statPill(gradient, shadow),
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hovered ? shadow.replace("0.35)", "0.5)") : shadow,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={styles.statOrb} />
      <div style={styles.statIcon}>{icon}</div>
      <div>
        <div style={styles.statLabel}>{label}</div>
        <div style={styles.statValue}>{value}</div>
      </div>
    </div>
  );
};

/* ─── Hoverable Button ──────────────────────────────────────────────────────── */
const HoverBtn = ({ baseStyle, hoverStyle, onClick, children }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      style={{ ...baseStyle, ...(hovered ? hoverStyle : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

/* ─── Main Page ─────────────────────────────────────────────────────────────── */
const Income = () => {
  useUser();
  const [incomeData, setIncomeData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({ show: false, data: null });

  /* Inject keyframes once */
  useEffect(() => {
    const id = "income-styles";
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
        .inc-fadein   { animation: fadeUp 0.45s ease both; }
        .inc-fadein-1 { animation-delay: 0.05s; }
        .inc-fadein-2 { animation-delay: 0.12s; }
        .inc-fadein-3 { animation-delay: 0.19s; }
        .inc-fadein-4 { animation-delay: 0.26s; }
        .inc-fadein-5 { animation-delay: 0.33s; }
      `;
      document.head.appendChild(tag);
    }
  }, []);

  const fetchIncomeDetails = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_INCOMES);
      if (response.status === 200) setIncomeData(response.data);
    } catch (error) {
      console.error("Failed to fetch income details:", error);
      toast.error(error.response?.data?.message || "Failed to fetch income details");
    } finally {
      setLoading(false);
    }
  };

  const fetchIncomeCategories = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.CATEGORY_BY_TYPE("income"));
      if (response.status === 200) setCategories(response.data);
    } catch (error) {
      console.error("Failed to fetch income categories:", error);
      toast.error(error.data?.message || "Failed to fetch income categories");
    }
  };

  const handleAddIncome = async (income) => {
    const { name, amount, date, icon, categoryId } = income;

    if (!name.trim()) { toast.error("Please enter a name"); return; }
    if (!amount || isNaN(amount) || Number(amount) <= 0) { toast.error("Amount should be a valid number greater than 0"); return; }
    if (!date) { toast.error("Please select a date"); return; }

    const today = new Date().toISOString().split("T")[0];
    if (date > today) { toast.error("Date cannot be in the future"); return; }
    if (!categoryId) { toast.error("Please select a category"); return; }

    try {
      const response = await axiosConfig.post(API_ENDPOINTS.ADD_INCOME, {
        name, amount: Number(amount), date, icon, categoryId,
      });
      if (response.status === 201) {
        setOpenAddIncomeModal(false);
        toast.success("Income added successfully");
        fetchIncomeDetails();
        fetchIncomeCategories();
      }
    } catch (error) {
      console.error("Error adding income:", error);
      toast.error(error.response?.data?.message || "Failed to add income");
    }
  };

  const deleteIncome = async (id) => {
    try {
      await axiosConfig.delete(API_ENDPOINTS.DELETE_INCOME(id));
      setOpenDeleteAlert({ show: false, data: null });
      toast.success("Income deleted successfully");
      fetchIncomeDetails();
    } catch (error) {
      console.error("Error deleting income:", error);
      toast.error(error.response?.data?.message || "Failed to delete income");
    }
  };

  const handleDownloadIncomeDetails = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.INCOME_EXCEL_DOWNLOAD, { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "income_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Income details downloaded successfully");
    } catch (error) {
      console.error("Error downloading income details:", error);
      toast.error(error.response?.data?.message || "Failed to download income");
    }
  };

  const handleEmailIncomeDetails = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.EMAIL_INCOME);
      if (response.status === 200) toast.success("Income details emailed successfully");
    } catch (error) {
      console.error("Error emailing income details:", error);
      toast.error(error.response?.data?.message || "Failed to email income");
    }
  };

  useEffect(() => {
    fetchIncomeDetails();
    fetchIncomeCategories();
  }, []);

  /* Derived stats */
  const totalIncome = incomeData.reduce((sum, t) => sum + (t.amount || 0), 0);
  const avgIncome   = incomeData.length > 0 ? Math.round(totalIncome / incomeData.length) : 0;

  if (loading) {
    return (
      <Dashboard activeMenu="Income">
        <div style={styles.loadingWrap}>
          <div style={styles.spinner} />
          <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>Loading income data…</span>
        </div>
      </Dashboard>
    );
  }

  return (
    <Dashboard activeMenu="Income">
      <div style={styles.page}>
        <div style={styles.container}>

          {/* ── Header ── */}
          <div style={styles.header} className="inc-fadein">
            <div>
              <div style={styles.greeting}>Track 💰</div>
              <h1 style={styles.title}>Income</h1>
            </div>

            <div style={styles.headerActions}>
              {/* Download */}
              <HoverBtn
                baseStyle={styles.btnSecondary("#0891b2", "rgba(8,145,178,0.1)")}
                hoverStyle={{
                  background: "#f0f9ff",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 16px rgba(8,145,178,0.2)",
                }}
                onClick={handleDownloadIncomeDetails}
              >
                <Download size={15} />
                Download
              </HoverBtn>

              {/* Email */}
              <HoverBtn
                baseStyle={styles.btnSecondary("#7c3aed", "rgba(124,58,237,0.1)")}
                hoverStyle={{
                  background: "#faf5ff",
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 16px rgba(124,58,237,0.2)",
                }}
                onClick={handleEmailIncomeDetails}
              >
                <Mail size={15} />
                Email
              </HoverBtn>

              {/* Add Income */}
              <HoverBtn
                baseStyle={styles.btnPrimary}
                hoverStyle={{
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 20px rgba(5,150,105,0.45)",
                }}
                onClick={() => setOpenAddIncomeModal(true)}
              >
                <Plus size={16} />
                Add Income
              </HoverBtn>
            </div>
          </div>

          {/* ── Stat Pills ── */}
          <div style={styles.statsRow}>
            <div className="inc-fadein inc-fadein-1">
              <StatPill
                icon={<Wallet size={18} color="#fff" />}
                label="Total Income"
                value={`₹${addThousandsSeparator(totalIncome)}`}
                gradient="linear-gradient(135deg, #059669 0%, #047857 100%)"
                shadow="0 8px 24px rgba(5,150,105,0.35)"
              />
            </div>
            <div className="inc-fadein inc-fadein-2">
              <StatPill
                icon={<TrendingUp size={18} color="#fff" />}
                label="Avg per Entry"
                value={`₹${addThousandsSeparator(avgIncome)}`}
                gradient="linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)"
                shadow="0 8px 24px rgba(79,70,229,0.35)"
              />
            </div>
            <div className="inc-fadein inc-fadein-3">
              <StatPill
                icon={<Plus size={18} color="#fff" />}
                label="Total Entries"
                value={incomeData.length}
                gradient="linear-gradient(135deg, #0891b2 0%, #0e7490 100%)"
                shadow="0 8px 24px rgba(8,145,178,0.35)"
              />
            </div>
          </div>

          {/* ── Overview Chart Widget ── */}
          <div className="inc-fadein inc-fadein-4" style={styles.widget}>
            <div style={styles.widgetHeader}>
              <span style={styles.widgetTitle}>Income Overview</span>
              <span style={styles.widgetBadge}>Line Chart</span>
            </div>
            <IncomeOverview
              transactions={incomeData}
              onAddIncome={() => setOpenAddIncomeModal(true)}
            />
          </div>

          {/* ── Income List Widget ── */}
          <div className="inc-fadein inc-fadein-5" style={styles.widget}>
            <div style={styles.widgetHeader}>
              <span style={styles.widgetTitle}>All Income Entries</span>
              <span style={styles.widgetBadge}>{incomeData.length} records</span>
            </div>
            <IncomeList
              transactions={incomeData}
              onDelete={(id) => setOpenDeleteAlert({ show: true, data: id })}
              onDownload={handleDownloadIncomeDetails}
              onEmail={handleEmailIncomeDetails}
            />
          </div>

        </div>
      </div>

      {/* ── Add Income Modal ── */}
      <Modal
        isOpen={openAddIncomeModal}
        onClose={() => setOpenAddIncomeModal(false)}
        title="Add Income"
      >
        <AddIncomeForm
          onAddIncome={(income) => handleAddIncome(income)}
          categories={categories}
        />
      </Modal>

      {/* ── Delete Confirmation Modal ── */}
      <Modal
        isOpen={openDeleteAlert.show}
        onClose={() => setOpenDeleteAlert({ show: false, data: null })}
        title="Delete Income"
      >
        <DeleteAlert
          content="Are you sure you want to delete this income entry?"
          onDelete={() => deleteIncome(openDeleteAlert.data)}
        />
      </Modal>
    </Dashboard>
  );
};

export default Income;