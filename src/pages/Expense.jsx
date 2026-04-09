import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useUser } from "../hooks/useUser.jsx";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import Dashboard from "../components/Dashboard.jsx";
import ExpenseOverview from "../components/ExpenseOverview.jsx";
import ExpenseList from "../components/ExpenseList.jsx";
import Modal from "../components/Modal.jsx";
import AddExpenseForm from "../components/AddExpenseForm.jsx";
import DeleteAlert from "../components/DeleteAlert.jsx";
import { Plus, Coins, TrendingDown, Download, Mail, BarChart2 } from "lucide-react";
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
    background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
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
  widgetBadge: (color = "#dc2626") => ({
    fontSize: "0.7rem",
    fontWeight: 600,
    padding: "0.2rem 0.55rem",
    borderRadius: "99px",
    background: color + "18",
    color: color,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  }),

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
    borderTop: "3px solid #dc2626",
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
const Expense = () => {
  useUser();
  const navigate = useNavigate();
  const [expenseData, setExpenseData] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openAddExpenseModal, setOpenAddExpenseModal] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({ show: false, data: null });

  /* Inject keyframes once */
  useEffect(() => {
    const id = "expense-styles";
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
        .exp-fadein   { animation: fadeUp 0.45s ease both; }
        .exp-fadein-1 { animation-delay: 0.05s; }
        .exp-fadein-2 { animation-delay: 0.12s; }
        .exp-fadein-3 { animation-delay: 0.19s; }
        .exp-fadein-4 { animation-delay: 0.26s; }
        .exp-fadein-5 { animation-delay: 0.33s; }
      `;
      document.head.appendChild(tag);
    }
  }, []);

  const fetchExpenseDetails = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosConfig.get(`${API_ENDPOINTS.GET_ALL_EXPENSE}`);
      if (response.data) setExpenseData(response.data);
    } catch (error) {
      console.error("Failed to fetch expense details:", error);
      toast.error("Failed to fetch expense details.");
    } finally {
      setLoading(false);
    }
  };

  const fetchExpenseCategories = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.CATEGORY_BY_TYPE("expense"));
      if (response.data) setCategories(response.data);
    } catch (error) {
      console.error("Failed to fetch expense categories:", error);
      toast.error("Failed to fetch expense categories.");
    }
  };

  const handleAddExpense = async (expense) => {
    const { name, categoryId, amount, date, icon } = expense;

    if (!name.trim()) { toast.error("Name is required."); return; }
    if (!categoryId) { toast.error("Category is required."); return; }
    if (!amount || isNaN(amount) || Number(amount) <= 0) { toast.error("Amount should be a valid number greater than 0."); return; }
    if (!date) { toast.error("Date is required."); return; }

    const today = new Date().toISOString().split("T")[0];
    if (date > today) { toast.error("Date cannot be in the future"); return; }

    try {
      await axiosConfig.post(API_ENDPOINTS.ADD_EXPENSE, {
        name, categoryId, amount: Number(amount), date, icon,
      });
      setOpenAddExpenseModal(false);
      toast.success("Expense added successfully");
      fetchExpenseDetails();
      fetchExpenseCategories();
    } catch (error) {
      console.error("Error adding expense:", error.response?.data?.message || error.message);
      toast.error(error.response?.data?.message || "Failed to add expense.");
    }
  };

  const deleteExpense = async (id) => {
    try {
      await axiosConfig.delete(API_ENDPOINTS.DELETE_EXPENSE(id));
      setOpenDeleteAlert({ show: false, data: null });
      toast.success("Expense deleted successfully");
      fetchExpenseDetails();
    } catch (error) {
      console.error("Error deleting expense:", error.response?.data?.message || error.message);
      toast.error(error.response?.data?.message || "Failed to delete expense.");
    }
  };

  const handleDownloadExpenseDetails = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.EXPENSE_EXCEL_DOWNLOAD, { responseType: "blob" });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "expense_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success("Expense details downloaded successfully!");
    } catch (error) {
      console.error("Error downloading expense details:", error);
      toast.error("Failed to download expense details.");
    }
  };

  const handleEmailExpenseDetails = async () => {
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.EMAIL_EXPENSE);
      if (response.status === 200) toast.success("Expense details emailed successfully");
    } catch (error) {
      console.error("Error emailing expense details:", error);
      toast.error("Failed to email expense details.");
    }
  };

  useEffect(() => {
    fetchExpenseDetails();
    fetchExpenseCategories();
  }, []);

  /* Derived stats */
  const totalExpense = expenseData.reduce((sum, t) => sum + (t.amount || 0), 0);
  const avgExpense   = expenseData.length > 0 ? Math.round(totalExpense / expenseData.length) : 0;

  if (loading) {
    return (
      <Dashboard activeMenu="Expense">
        <div style={styles.loadingWrap}>
          <div style={styles.spinner} />
          <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>Loading expense data…</span>
        </div>
      </Dashboard>
    );
  }

  return (
    <Dashboard activeMenu="Expense">
      <div style={styles.page}>
        <div style={styles.container}>

          {/* ── Header ── */}
          <div style={styles.header} className="exp-fadein">
            <div>
              <div style={styles.greeting}>Monitor 📊</div>
              <h1 style={styles.title}>Expenses</h1>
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
                onClick={handleDownloadExpenseDetails}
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
                onClick={handleEmailExpenseDetails}
              >
                <Mail size={15} />
                Email
              </HoverBtn>

              {/* Add Expense */}
              <HoverBtn
                baseStyle={styles.btnPrimary}
                hoverStyle={{
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 20px rgba(220,38,38,0.45)",
                }}
                onClick={() => setOpenAddExpenseModal(true)}
              >
                <Plus size={16} />
                Add Expense
              </HoverBtn>
            </div>
          </div>

          {/* ── Stat Pills ── */}
          <div style={styles.statsRow}>
            <div className="exp-fadein exp-fadein-1">
              <StatPill
                icon={<Coins size={18} color="#fff" />}
                label="Total Expenses"
                value={`₹${addThousandsSeparator(totalExpense)}`}
                gradient="linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)"
                shadow="0 8px 24px rgba(220,38,38,0.35)"
              />
            </div>
            <div className="exp-fadein exp-fadein-2">
              <StatPill
                icon={<TrendingDown size={18} color="#fff" />}
                label="Avg per Entry"
                value={`₹${addThousandsSeparator(avgExpense)}`}
                gradient="linear-gradient(135deg, #ea580c 0%, #c2410c 100%)"
                shadow="0 8px 24px rgba(234,88,12,0.35)"
              />
            </div>
            <div className="exp-fadein exp-fadein-3">
              <StatPill
                icon={<BarChart2 size={18} color="#fff" />}
                label="Total Entries"
                value={expenseData.length}
                gradient="linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)"
                shadow="0 8px 24px rgba(79,70,229,0.35)"
              />
            </div>
          </div>

          {/* ── Overview Chart Widget ── */}
          <div className="exp-fadein exp-fadein-4" style={styles.widget}>
            <div style={styles.widgetHeader}>
              <span style={styles.widgetTitle}>Expense Overview</span>
              <span style={styles.widgetBadge("#dc2626")}>Line Chart</span>
            </div>
            <ExpenseOverview
              transactions={expenseData}
              onExpenseIncome={() => setOpenAddExpenseModal(true)}
            />
          </div>

          {/* ── Expense List Widget ── */}
          <div className="exp-fadein exp-fadein-5" style={styles.widget}>
            <div style={styles.widgetHeader}>
              <span style={styles.widgetTitle}>All Expense Entries</span>
              <span style={styles.widgetBadge("#dc2626")}>{expenseData.length} records</span>
            </div>
            <ExpenseList
              transactions={expenseData}
              onDelete={(id) => setOpenDeleteAlert({ show: true, data: id })}
              onDownload={handleDownloadExpenseDetails}
              onEmail={handleEmailExpenseDetails}
            />
          </div>

        </div>
      </div>

      {/* ── Add Expense Modal ── */}
      <Modal
        isOpen={openAddExpenseModal}
        onClose={() => setOpenAddExpenseModal(false)}
        title="Add Expense"
      >
        <AddExpenseForm
          onAddExpense={handleAddExpense}
          categories={categories}
        />
      </Modal>

      {/* ── Delete Confirmation Modal ── */}
      <Modal
        isOpen={openDeleteAlert.show}
        onClose={() => setOpenDeleteAlert({ show: false, data: null })}
        title="Delete Expense"
      >
        <DeleteAlert
          content="Are you sure you want to delete this expense entry?"
          onDelete={() => deleteExpense(openDeleteAlert.data)}
        />
      </Modal>
    </Dashboard>
  );
};

export default Expense;