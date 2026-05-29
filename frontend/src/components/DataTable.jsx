function DataTable({ data, type }){

    if (!data || data.length === 0){
        return <p className="no-data">No hay datos disponibles</p>
    }

    const headers = Object.keys(data[0])
    const columnsToShow = ['datetime', 'temp', 'vel_viento', 'dir_viento', 'dir_rosa', 'presion', 'humedad', 'ppt_cincom', 'rad_solar', 'evt_cincom']
    
    const displayHeaders = columnsToShow.filter(h => headers.includes(h))
    
    const getColumnLabel = (header) => {
        const labels = {
            'datetime': 'Fecha/Hora',
            'temp': 'Temp (°C)',
            'vel_viento': 'Vel. Viento',
            'dir_viento': 'Dir. Viento',
            'dir_rosa': 'Dir. Rosa',
            'presion': 'Presión (hPa)',
            'humedad': 'Humedad (%)',
            'ppt_cincom': 'PPT (mm)',
            'rad_solar': 'Rad. Solar',
            'evt_cincom': 'EVT (mm)'
        }
        return labels[header] || header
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

    const formatValue = (value) => {
        if (value === null || value === undefined || value === 'ND' || value === '') return 'ND'
        return String(value)
    }

    return (
        <div className="table-container">
            <table className="data-table">
                <thead>
                    <tr>
                        <th>#</th>
                        {
                            displayHeaders.map((header) => (
                                <th key={header}>{getColumnLabel(header)}</th>
                            ))
                        }
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((row, index) => (
                            <tr key={index} className={type === 'processed' ? 'row-processed' : 'row-original'}>
                                <td className="row-number">{index + 1}</td>
                                {
                                    displayHeaders.map((header) => (
                                        <td key={header} className={row[header] === 'ND' || row[header] === null || row[header] === undefined ? 'cell-nd' : ''}>
                                            {header === 'datetime' ? formatDateTime(row[header]) : formatValue(row[header])}
                                        </td>
                                    ))
                                }
                            </tr>
                        ))
                    }
                </tbody>
            </table>
            <p className="table-info">
                Total de registros: <strong>{data.length}</strong>
            </p>
        </div>
    )
}

export default DataTable