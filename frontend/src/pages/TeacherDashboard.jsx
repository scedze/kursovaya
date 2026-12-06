export default function TeacherDashboard() {
    const students = [
        { name: 'Иванов Алексей', risk: 'high', attendance: 65, avgScore: 58 },
        { name: 'Петрова Мария', risk: 'medium', attendance: 80, avgScore: 72 },
        { name: 'Сидоров Дмитрий', risk: 'low', attendance: 95, avgScore: 88 },
        { name: 'Кузнецова Анна', risk: 'high', attendance: 60, avgScore: 55 },
    ];

    const getRiskColor = (risk) => {
        switch (risk) {
            case 'high': return '#e74c3c';
            case 'medium': return '#f39c12';
            default: return '#27ae60';
        }
    };

    return (
        <div>
            <h1 style={{ marginBottom: '30px' }}>Дашборд преподавателя</h1>

            <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                <h2 style={{ marginBottom: '20px' }}>Группа: IT для начинающих</h2>

                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #ecf0f1' }}>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Ученик</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Посещаемость</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Средний балл</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Статус риска</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((student, idx) => (
                            <tr key={idx} style={{ borderBottom: '1px solid #ecf0f1' }}>
                                <td style={{ padding: '12px' }}>{student.name}</td>
                                <td style={{ padding: '12px' }}>{student.attendance}%</td>
                                <td style={{ padding: '12px' }}>{student.avgScore}</td>
                                <td style={{ padding: '12px' }}>
                                    <span style={{
                                        padding: '5px 10px',
                                        background: getRiskColor(student.risk),
                                        color: 'white',
                                        borderRadius: '5px',
                                        fontSize: '12px'
                                    }}>
                                        {student.risk === 'high' ? 'Высокий риск' : student.risk === 'medium' ? 'Средний' : 'Низкий'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}