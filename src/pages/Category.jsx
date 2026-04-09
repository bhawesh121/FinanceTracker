import Dashboard from "../components/Dashboard.jsx";
import { useUser } from "../hooks/useUser.jsx";
import { Plus, Tag, ArrowUpRight } from "lucide-react";
import CategoryList from "../components/CategoryList.jsx";
import { useEffect, useState } from "react";
import axiosConfig from "../util/axiosConfig.jsx";
import { API_ENDPOINTS } from "../util/apiEndpoints.js";
import toast from "react-hot-toast";
import Modal from "../components/Modal.jsx";
import AddCategoryForm from "../components/AddCategoryForm.jsx";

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

  /* ── Add button ── */
  btnAdd: {
    display: "flex",
    alignItems: "center",
    gap: "0.4rem",
    background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "0.6rem 1.2rem",
    fontSize: "0.875rem",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(79,70,229,0.35)",
    transition: "transform 0.18s ease, box-shadow 0.18s ease",
  },

  /* ── Stat pill row ── */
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
  statPillOrb: {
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
    fontSize: "1.4rem",
    fontWeight: 700,
    letterSpacing: "-0.02em",
    lineHeight: 1,
  },

  /* ── List widget ── */
  widget: {
    background: "#ffffff",
    borderRadius: "18px",
    padding: "1.5rem",
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
    border: "1px solid rgba(0,0,0,0.05)",
    transition: "box-shadow 0.2s ease",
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
    background: "#4f46e518",
    color: "#4f46e5",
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
    borderTop: "3px solid #6366f1",
    animation: "spin 0.8s linear infinite",
  },
};

/* ─── Stat Pill Component ───────────────────────────────────────────────────── */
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
      <div style={styles.statPillOrb} />
      <div style={styles.statIcon}>{icon}</div>
      <div>
        <div style={styles.statLabel}>{label}</div>
        <div style={styles.statValue}>{value}</div>
      </div>
    </div>
  );
};

/* ─── Main Page ─────────────────────────────────────────────────────────────── */
const Category = () => {
  useUser();
  const [loading, setLoading] = useState(false);
  const [categoryData, setCategoryData] = useState([]);
  const [openAddCategoryModal, setOpenAddCategoryModal] = useState(false);
  const [openEditCategoryModal, setOpenEditCategoryModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [addHover, setAddHover] = useState(false);

  /* Inject shared keyframes once */
  useEffect(() => {
    const id = "category-styles";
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
        .cat-fadein   { animation: fadeUp 0.45s ease both; }
        .cat-fadein-1 { animation-delay: 0.05s; }
        .cat-fadein-2 { animation-delay: 0.12s; }
        .cat-fadein-3 { animation-delay: 0.19s; }
        .cat-fadein-4 { animation-delay: 0.26s; }
      `;
      document.head.appendChild(tag);
    }
  }, []);

  const fetchCategoryDetails = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await axiosConfig.get(API_ENDPOINTS.GET_ALL_CATEGORIES);
      if (response.status === 200) {
        setCategoryData(response.data);
      }
    } catch (error) {
      console.error("Something went wrong. Please try again.", error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategoryDetails();
  }, []);

  const handleAddCategory = async (category) => {
    const { name, type, icon } = category;

    if (!name.trim()) {
      toast.error("Category Name is required");
      return;
    }

    const isDuplicate = categoryData.some(
      (c) => c.name.toLowerCase() === name.trim().toLowerCase()
    );
    if (isDuplicate) {
      toast.error("Category Name already exists");
      return;
    }

    try {
      const response = await axiosConfig.post(API_ENDPOINTS.ADD_CATEGORY, { name, type, icon });
      if (response.status === 201) {
        toast.success("Category added successfully");
        setOpenAddCategoryModal(false);
        fetchCategoryDetails();
      }
    } catch (error) {
      console.error("Error adding category:", error);
      toast.error(error.response?.data?.message || "Failed to add category.");
    }
  };

  const handleEditCategory = (categoryToEdit) => {
    setSelectedCategory(categoryToEdit);
    setOpenEditCategoryModal(true);
  };

  const handleUpdateCategory = async (updatedCategory) => {
    const { id, name, type, icon } = updatedCategory;

    if (!name.trim()) {
      toast.error("Category Name is required");
      return;
    }
    if (!id) {
      toast.error("Category ID is missing for update");
      return;
    }

    try {
      await axiosConfig.put(API_ENDPOINTS.UPDATE_CATEGORY(id), { name, type, icon });
      setOpenEditCategoryModal(false);
      setSelectedCategory(null);
      toast.success("Category updated successfully");
      fetchCategoryDetails();
    } catch (error) {
      console.error("Error updating category:", error.response?.data?.message || error.message);
      toast.error(error.response?.data?.message || "Failed to update category.");
    }
  };

  /* Derived counts */
  const incomeCount  = categoryData.filter((c) => c.type === "income").length;
  const expenseCount = categoryData.filter((c) => c.type === "expense").length;

  if (loading) {
    return (
      <Dashboard activeMenu="Category">
        <div style={styles.loadingWrap}>
          <div style={styles.spinner} />
          <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>Loading categories…</span>
        </div>
      </Dashboard>
    );
  }

  return (
    <Dashboard activeMenu="Category">
      <div style={styles.page}>
        <div style={styles.container}>

          {/* ── Header ── */}
          <div style={styles.header} className="cat-fadein">
            <div style={styles.headerLeft}>
              <div style={styles.greeting}>Manage 🗂️</div>
              <h1 style={styles.title}>All Categories</h1>
            </div>

            <button
              style={{
                ...styles.btnAdd,
                transform: addHover ? "translateY(-2px)" : "translateY(0)",
                boxShadow: addHover
                  ? "0 8px 20px rgba(79,70,229,0.45)"
                  : "0 4px 14px rgba(79,70,229,0.35)",
              }}
              onMouseEnter={() => setAddHover(true)}
              onMouseLeave={() => setAddHover(false)}
              onClick={() => setOpenAddCategoryModal(true)}
            >
              <Plus size={16} />
              Add Category
            </button>
          </div>

          {/* ── Stat Pills ── */}
          <div style={styles.statsRow}>
            <div className="cat-fadein cat-fadein-1">
              <StatPill
                icon={<Tag size={18} color="#fff" />}
                label="Total Categories"
                value={categoryData.length}
                gradient="linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)"
                shadow="0 8px 24px rgba(79,70,229,0.35)"
              />
            </div>

            <div className="cat-fadein cat-fadein-2">
              <StatPill
                icon={<ArrowUpRight size={18} color="#fff" />}
                label="Income Types"
                value={incomeCount}
                gradient="linear-gradient(135deg, #059669 0%, #047857 100%)"
                shadow="0 8px 24px rgba(5,150,105,0.35)"
              />
            </div>

            <div className="cat-fadein cat-fadein-3">
              <StatPill
                icon={<ArrowUpRight size={18} color="#fff" style={{ transform: "rotate(90deg)" }} />}
                label="Expense Types"
                value={expenseCount}
                gradient="linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)"
                shadow="0 8px 24px rgba(220,38,38,0.35)"
              />
            </div>
          </div>

          {/* ── Category List Widget ── */}
          <div className="cat-fadein cat-fadein-4" style={styles.widget}>
            <div style={styles.widgetHeader}>
              <span style={styles.widgetTitle}>Category List</span>
              <span style={styles.widgetBadge}>{categoryData.length} total</span>
            </div>
            <CategoryList
              categories={categoryData}
              onEditCategory={handleEditCategory}
            />
          </div>

        </div>
      </div>

      {/* ── Add Modal ── */}
      <Modal
        isOpen={openAddCategoryModal}
        onClose={() => setOpenAddCategoryModal(false)}
        title="Add Category"
      >
        <AddCategoryForm onAddCategory={handleAddCategory} />
      </Modal>

      {/* ── Edit Modal ── */}
      <Modal
        isOpen={openEditCategoryModal}
        onClose={() => {
          setOpenEditCategoryModal(false);
          setSelectedCategory(null);
        }}
        title="Update Category"
      >
        <AddCategoryForm
          initialCategoryData={selectedCategory}
          onAddCategory={handleUpdateCategory}
          isEditing={true}
        />
      </Modal>
    </Dashboard>
  );
};

export default Category;