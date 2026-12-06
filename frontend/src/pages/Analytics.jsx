import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar, Cell
} from 'recharts';

export default function Analytics() {
    const role = localStorage.getItem('userRole') || 'student';

    // Данные для Админа/Преподавателя (общая динамика)
    const schoolData = [
        { month: 'Сен', avgScore: 62, attendance: 78 },
        { month: 'Окт', avgScore: 68, attendance: 81 },
        { month: 'Ноя', avgScore: 74, attendance: 85 },
        { month: 'Дек', avgScore: 71, attendance: 83 },
    ];

    // Данные для Ученика (успеваемость по модулям)
    const studentProgressData = [
        { module: 'HTML', score: 85 },
        { module: 'CSS', score: 72 },
        { module: 'JS Основы', score: 60 },
        { module: 'React', score: 45 },
        { module: 'Git', score: 90 },
    ];

    // Предиктивный расчет (формула из аналитической части КП)
    const calculatePrediction = () => {
        const avgScore = studentProgressData.reduce((acc, curr) => acc + curr.score, 0) / studentProgressData.length;
        const attendance = 85; // Хардкод для MVP, потом возьмем с бэка
        const trend = 5; // Динамика

        // Формула: 0.4 * посещаемость + 0.4 * средний балл + 0.2 * тренд
        const score = (0.4 * attendance) + (0.4 * avgScore) + (0.2 * trend);
        return Math.round(score);
    };

    const predictionScore = calculatePrediction();

    // Цвета для баров студента
    const getBarColor = (score) => {
        if (score >= 80) return '#27ae60'; // Зеленый
        if (score >= 60) return '#f39c12'; // Желтый
        return '#e74c3c'; // Красный
    };

    return (
        <div>
            <h1 style={{ marginBottom: '30px' }}>
                {role === 'student' ? 'Моя успеваемость и прогноз' : 'Аналитика успеваемости'}
            </h1>

            {/* БЛОК ДЛЯ УЧЕНИКА */}
            {role === 'student' && (
                <>
                    {/* Карточка предиктивного прогноза */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '30px' }}>
                        <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                            <h3 style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '10px' }}>Индекс успешности</h3>
                            <p style={{ fontSize: '32px', fontWeight: 'bold', color: predictionScore >= 70 ? '#27ae60' : '#e74c3c' }}>
                                {predictionScore}%
                            </p>
                        </div>
                        <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                            <h3 style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '10px' }}>Прогноз итога</h3>
                            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2c3e50', marginTop: '10px' }}>
                                {predictionScore >= 70 ? '🟢 Успешно' : '🔴 Требуется внимание'}
                            </p>
                        </div>
                        <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                            <h3 style={{ color: '#7f8c8d', fontSize: '14px', marginBottom: '10px' }}>Рекомендация</h3>
                            <p style={{ fontSize: '14px', color: '#555', marginTop: '10px' }}>
                                {predictionScore >= 70
                                    ? 'Отличный темп! Продолжайте в том же духе.'
                                    : 'Рекомендуем повторить модуль "React" и посетить 2 доп. занятия.'}
                            </p>
                        </div>
                    </div>

                    {/* График успеваемости по модулям */}
                    <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                        <h2 style={{ marginBottom: '20px' }}>Оценки по пройденным модулям</h2>
                        <ResponsiveContainer width="100%" height={350}>
                            <BarChart data={studentProgressData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="module" />
                                <YAxis domain={[0, 100]} />
                                <Tooltip />
                                <Bar dataKey="score" name="Балл">
                                    {studentProgressData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={getBarColor(entry.score)} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </>
            )}

            {/* БЛОК ДЛЯ АДМИНА / ПРЕПОДАВАТЕЛЯ */}
            {(role === 'admin' || role === 'teacher') && (
                <div style={{ background: 'white', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                    <h2 style={{ marginBottom: '20px' }}>
                        {role === 'admin' ? 'Динамика по всей школе' : 'Динамика по вашим группам'}
                    </h2>
                    <ResponsiveContainer width="100%" height={350}>
                        <LineChart data={schoolData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="avgScore" stroke="#667eea" name="Средний балл" strokeWidth={2} />
                            <Line type="monotone" dataKey="attendance" stroke="#27ae60" name="Посещаемость %" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
}