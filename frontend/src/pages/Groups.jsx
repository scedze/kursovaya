export default function Groups() {
    const groups = [
        { name: 'IT для начинающих', direction: 'IT', teacher: 'Смирнов И.А.', students: 12, capacity: 15 },
        { name: 'Английский A1', direction: 'Языки', teacher: 'Волкова Е.П.', students: 8, capacity: 10 },
        { name: 'Фортепиано (младшая)', direction: 'Музыка', teacher: 'Орлова М.С.', students: 6, capacity: 8 },
        { name: 'Python-продвинутый', direction: 'IT', teacher: 'Смирнов И.А.', students: 10, capacity: 12 },
    ];

    return (
        <div>
            <h1 style={{ marginBottom: '30px' }}>Учебные группы</h1>
            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #ecf0f1' }}>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Название</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Направление</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Преподаватель</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Ученики</th>
                        </tr>
                    </thead>
                    <tbody>
                        {groups.map((g, i) => (
                            <tr key={i} style={{ borderBottom: '1px solid #ecf0f1' }}>
                                <td style={{ padding: '12px', fontWeight: 'bold' }}>{g.name}</td>
                                <td style={{ padding: '12px' }}>{g.direction}</td>
                                <td style={{ padding: '12px' }}>{g.teacher}</td>
                                <td style={{ padding: '12px' }}>
                                    {g.students} / {g.capacity}
                                    <div style={{ background: '#ecf0f1', borderRadius: '5px', height: '8px', marginTop: '5px', overflow: 'hidden' }}>
                                        <div style={{ background: g.students >= g.capacity ? '#e74c3c' : '#3498db', width: (g.students / g.capacity * 100) + '%', height: '100%' }} />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}