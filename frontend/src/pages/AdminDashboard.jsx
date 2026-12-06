export default function AdminDashboard() {
    return (
        <div>
            <h1 style={{ marginBottom: '30px' }}>Дашборд администратора</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '10px' }}>Всего учеников</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>127</p>
                </div>
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '10px' }}>Активных групп</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#2c3e50' }}>15</p>
                </div>
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '10px' }}>Средняя посещаемость</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#27ae60' }}>87%</p>
                </div>
            </div>

            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                <h2 style={{ marginBottom: '20px' }}>Управление</h2>
                <button style={{ padding: '10px 20px', background: '#3498db', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginRight: '10px' }}>
                    + Создать группу
                </button>
                <button style={{ padding: '10px 20px', background: '#9b59b6', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
                    + Добавить ученика
                </button>
            </div>
        </div>
    );
}