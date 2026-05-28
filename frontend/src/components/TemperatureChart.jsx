import {LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from 'recharts'

function TemperatureChart({ data }){
    return (
        <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="datetime" />
                <YAxis/>
                <Tooltip/>
                <Line type="monotone" dataKey="temp"/>
            </LineChart>
        </ResponsiveContainer>
    )
}

export default TemperatureChart