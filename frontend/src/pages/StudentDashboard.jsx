export default function StudentDashboard() {
    return (
        <div>
            <h1 style={{ marginBottom: '30px' }}>Мой прогресс</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '30px' }}>
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '10px' }}>Прогресс курса</h3>
                    <div style={{ background: '#ecf0f1', borderRadius: '10px', height: '30px', overflow: 'hidden' }}>
                        <div style={{
                            background: 'linear-gradient(90deg, #27ae60, #2ecc71)',
                            width: '65%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontWeight: 'bold'
                        }}>
                            65%
                        </div>
                    </div>
                    <p style={{ marginTop: '10px', color: '#555' }}>IT для начинающих</p>
                </div>

                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <h3 style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '10px' }}>Прогноз успешности</h3>
                    <p style={{ fontSize: '32px', fontWeight: 'bold', color: '#27ae60', marginBottom: '10px' }}>
                        🟢 Высокая
                    </p>
                    <p style={{ color: '#555', fontSize: '14px' }}>
                        Вероятность успешного завершения курса: 82%
                    </p>
                </div>
            </div>

            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                <h2 style={{ marginBottom: '20px' }}>Последние занятия</h2>
                <div style={{ marginBottom: '15px', padding: '15px', background: '#f8f9fa', borderRadius: '5px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <strong>Основы HTML</strong>
                        <span style={{ color: '#27ae60', fontWeight: 'bold' }}>85/100</span>
                    </div>
                    <p style={{ color: '#7f8c8d', fontSize: '14px', margin: 0 }}>15 ноября 2026</p>
                </div>
                <div style={{ marginBottom: '15px', padding: '15px', background: '#f8f9fa', borderRadius: '5px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                        <strong>CSS Flexbox</strong>
                        <span style={{ color: '#f39c12', fontWeight: 'bold' }}>72/100</span>
                    </div>
                    <p style={{ color: '#7f8c8d', fontSize: '14px', margin: 0 }}>12 ноября 2026</p>
                </div>
            </div>
        </div>
    );
}