import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from 'recharts'
import { useMemo } from 'react'

function TemperatureChart({ processedData }){

    const chartData = useMemo(() => {
        return processedData.map((proc) => {
            const time = new Date(proc.datetime)
            const hours = String(time.getHours()).padStart(2, '0')
            const minutes = String(time.getMinutes()).padStart(2, '0')
            
            return {
                time: `${hours}:${minutes}`,
                fullDate: proc.datetime,
                temperatura: proc.temp === 'ND' ? null : parseFloat(proc.temp)
            }
        })
    }, [processedData])

    return (
        <div className="chart-container">
            <ResponsiveContainer width="100%" height={400}>
                <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 30 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis 
                        dataKey="time" 
                        label={{ value: 'Hora', position: 'insideBottom', offset: -15 }}
                        tick={{ fontSize: 11 }}
                    />
                    <YAxis 
                        label={{ value: 'Temperatura (°C)', angle: -90, position: 'insideLeft', offset: -5 }}
                        domain={['auto', 'auto']}
                        tick={{ fontSize: 11 }}
                    />
                    <Tooltip 
                        formatter={(value) => {
                            if (value === null || value === undefined) return ['ND', 'Temperatura']
                            return [value.toFixed(2) + ' °C', 'Temperatura']
                        }}
                        labelFormatter={(label) => `Hora: ${label}`}
                    />
                    <Line 
                        type="linear"
                        dataKey="temperatura"
                        stroke="#82ca9d"
                        strokeWidth={2}
                        dot={{ r: 4, fill: '#82ca9d' }}
                        activeDot={{ r: 6 }}
                        connectNulls={false}
                        name="Temperatura Interpolada"
                    />
                </LineChart>
            </ResponsiveContainer>

            <div className="chart-legend">
                <div className="legend-item">
                    <span className="legend-color" style={{backgroundColor: '#82ca9d'}}></span>
                    <span>Temperatura Interpolada (Cincominutal)</span>
                </div>
            </div>

            <p className="chart-note">
                <strong>Nota:</strong> Los espacios vacíos en la línea indican periodos donde no hay datos disponibles (ND). 
                La línea se rompe en esos puntos para reflejar la ausencia real de información.
            </p>
        </div>
    )
}

export default TemperatureChart