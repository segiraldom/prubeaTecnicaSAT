function HistoryTable({ history }) {
    if (!history || history.length === 0) {
        return <p className="no-data">No hay historial disponible en la base de datos</p>
    }

    const formatDateTime = (value) => {
        if (!value) return 'ND'
        try {
            const date = new Date(value)
            if (isNaN(date.getTime())) return value
            return date.toLocaleString('es-CO', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            })
        } catch {
            return value
        }
    }

    const getPreviewData = (record) => {
        if (!record.result || record.result.length === 0) return 'Sin datos'
        const data = record.result
        return `${data.length} registros | ${data[0]?.datetime || ''} - ${data[data.length - 1]?.datetime || ''}`
    }

    return (
        <div className="table-container">
            <table className="data-table history-table">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Fecha de Cálculo</th>
                        <th>Resumen</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        history.map((record, index) => (
                            <tr key={record.id || index}>
                                <td className="row-number">{index + 1}</td>
                                <td>{formatDateTime(record.created_at)}</td>
                                <td className="history-preview">{getPreviewData(record)}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            <p className="table-info">
                Últimos cálculos almacenados: <strong>{history.length}</strong>
            </p>
        </div>
    )
}

export default HistoryTable