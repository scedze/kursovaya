import { Outlet, useNavigate, useLocation } from 'react-router-dom';

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem('userRole') || 'student';

  const roleName = {
    admin: 'Администратор',
    teacher: 'Преподаватель',
    student: 'Ученик'
  }[role];

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const getMenuItems = () => {
    return [
      { label: '📊 Дашборд', path: '/' + role },
      { label: '👥 Группы', path: '/groups' },
      { label: '📈 Аналитика', path: '/analytics' },
    ];
  };

  const menuItems = getMenuItems();

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside style={{
        width: '250px',
        background: '#2c3e50',
        color: 'white',
        padding: '20px',
        position: 'sticky',
        top: 0,
        height: '100vh'
      }}>
        <h2 style={{ marginBottom: '30px', fontSize: '20px' }}>Edu Platform</h2>
        <div style={{ marginBottom: '20px', padding: '10px', background: '#34495e', borderRadius: '5px' }}>
          <strong>Роль:</strong> {roleName}
        </div>
        <nav>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <li key={item.path} style={{ marginBottom: '10px' }}>
                  <button
                    onClick={() => navigate(item.path)}
                    style={{
                      width: '100%',
                      padding: '10px',
                      background: isActive ? '#667eea' : 'transparent',
                      color: 'white',
                      border: 'none',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: '5px',
                      fontSize: '15px',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => { if (!isActive) e.target.style.background = '#3d566e'; }}
                    onMouseLeave={(e) => { if (!isActive) e.target.style.background = 'transparent'; }}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <button
          onClick={handleLogout}
          style={{
            marginTop: '30px',
            width: '100%',
            padding: '10px',
            background: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          Выйти
        </button>
      </aside>

      <main style={{ flex: 1, padding: '30px', background: '#ecf0f1' }}>
        <Outlet />
      </main>
    </div>
  );
}