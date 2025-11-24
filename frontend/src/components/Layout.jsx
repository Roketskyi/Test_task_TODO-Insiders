import { useAuth } from '../context/AuthContext';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-xl sm:text-2xl font-bold text-blue-600">
                📝 <span className="hidden xs:inline">TODO App</span>
                <span className="inline xs:hidden">TODO</span>
              </h1>
            </div>

            {/* User info and logout */}
            <div className="flex items-center gap-2 sm:gap-4">
              {/* Desktop: full greeting */}
              <span className="hidden sm:block text-gray-700 text-sm">
                Привіт, <span className="font-semibold">{user?.name}</span>
              </span>
              
              {/* Mobile: just icon + first name */}
              <span className="sm:hidden text-gray-700 text-xs font-medium">
                👤 {user?.name?.split(' ')[0]}
              </span>

              <button
                onClick={logout}
                className="btn btn-secondary text-xs sm:text-sm px-2 py-1.5 sm:px-4 sm:py-2"
              >
                Вийти
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-center text-gray-500 text-sm">
            © 2025 TODO App. Професійний менеджер завдань.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
