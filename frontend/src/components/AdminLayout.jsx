import { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Tags, Users, LogOut, FileText, Menu, X } from 'lucide-react';

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/orders', label: 'Orders', icon: FileText },
  { to: '/admin/products', label: 'Products', icon: Package },
  { to: '/admin/categories', label: 'Categories', icon: Tags },
  { to: '/admin/staff', label: 'Staff', icon: Users },
];

const SidebarContent = ({ onNavigate, onLogout }) => (
  <>
    <div className="p-5 sm:p-6 text-xl sm:text-2xl font-bold text-gray-800 border-b">Admin Panel</div>
    <nav className="flex-1 p-4 space-y-2">
      {navItems.map(({ to, label, icon: Icon }) => (
        <Link
          key={to}
          to={to}
          onClick={onNavigate}
          className="flex items-center space-x-2 p-3 text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <Icon size={20} /><span>{label}</span>
        </Link>
      ))}
    </nav>
    <div className="p-4 border-t">
      <button onClick={onLogout} className="flex items-center space-x-2 p-3 text-red-600 hover:bg-red-50 rounded-lg w-full">
        <LogOut size={20} /><span>Logout</span>
      </button>
    </div>
  </>
);

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-100 overflow-x-hidden">
      <aside className="w-64 bg-white shadow-md hidden md:flex flex-col">
        <SidebarContent onNavigate={() => setSidebarOpen(false)} onLogout={handleLogout} />
      </aside>
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            aria-label="Close navigation overlay"
            className="absolute inset-0 bg-gray-900/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-white shadow-xl">
            <button
              type="button"
              aria-label="Close navigation"
              onClick={() => setSidebarOpen(false)}
              className="absolute right-3 top-3 rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={20} />
            </button>
            <SidebarContent onNavigate={() => setSidebarOpen(false)} onLogout={handleLogout} />
          </aside>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b bg-white px-4 py-3 shadow-sm md:hidden">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100"
          >
            <Menu size={22} />
          </button>
          <span className="text-sm font-semibold text-gray-700">Admin Panel</span>
        </header>
        <main className="min-w-0 flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children || <Outlet />}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
