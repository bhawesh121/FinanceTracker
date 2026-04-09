import Menubar from "./Menubar.jsx";
import Sidebar from "./Sidebar.jsx";
import { useContext } from "react";
import { AppContext } from "../context/AppContext.jsx";

const Dashboard = ({ children, activeMenu }) => {
  const { user } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-indigo-50/40">
      <Menubar activeMenu={activeMenu} />

      {user && (
        <div className="flex h-[calc(100vh-64px)]">
          {/* ── Sidebar ── */}
          <div className="max-[1080px]:hidden flex-shrink-0 h-full sticky top-16 overflow-y-auto">
            <Sidebar activeMenu={activeMenu} />
          </div>

          {/* ── Main content ── */}
          <main className="flex-1 min-w-0 overflow-y-auto">
            <div className="w-full px-5 py-6 md:px-8">
              {children}
            </div>
          </main>
        </div>
      )}
    </div>
  );
};

export default Dashboard;