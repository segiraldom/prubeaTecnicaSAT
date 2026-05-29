import { useState, useEffect } from "react";

import FileUpload from './components/FileUpload'
import DataTable from "./components/DataTable";
import TemperatureChart from "./components/TemperatureChart";
import HistoryTable from "./components/HistoryTable";

import { homogenizeData, getHistory } from "./services/api";

function App(){
    
    const [originalData, setOriginalData] = useState([])
    const [processedData, setProcessedData] = useState([])
    const [historyData, setHistoryData] = useState([])
    const [fileName, setFileName] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [historyLoading, setHistoryLoading] = useState(false)

    const fetchHistory = async () => {
        setHistoryLoading(true)
        try {
            const data = await getHistory()
            setHistoryData(data)
        } catch (err) {
            console.error('Error al cargar historial:', err)
            // No mostrar error al usuario, solo dejar vacío
            setHistoryData([])
        } finally {
            setHistoryLoading(false)
        }
    }

    // Cargar historial al iniciar la aplicación
    useEffect(() => {
        const loadHistory = async () => {
            setHistoryLoading(true)
            try {
                const data = await getHistory()
                setHistoryData(data)
            } catch (err) {
                console.error('Error al cargar historial:', err)
                // No mostrar error al usuario, solo dejar vacío
                setHistoryData([])
            } finally {
                setHistoryLoading(false)
            }
        }
        loadHistory()
    }, [])

    const handleDataLoaded = async (jsonData, name) => {
        
        setOriginalData(jsonData.records)
        setFileName(name)
        setLoading(true)
        setError('')
        
        try {
            const response = await homogenizeData(jsonData)
            setProcessedData(response.data)
            // Actualizar historial después de un nuevo cálculo
            await fetchHistory()
        }catch(error) {
            console.error(error)
            setError('Error al procesar los datos: ' + (error.message || 'Error de conexión con el servidor'))
            setProcessedData([])
        } finally {
            setLoading(false)
        }
    }

    const handleReset = () => {
        setOriginalData([])
        setProcessedData([])
        setFileName('')
        setError('')
    }

    return (
        <div className="container">
            <h1>Homogenización Climática</h1>
            <p className="subtitle">
                Sistema de interpolación cincominutal para datos de estaciones meteorológicas
            </p>
            
            <FileUpload onDataLoaded={handleDataLoaded}/>

            {fileName && <p className="file-info">Archivo cargado: <strong>{fileName}</strong></p>}

            {error && <div className="error-message">{error}</div>}

            {loading && (
                <div className="loading">
                    <div className="spinner"></div>
                    <p>Procesando datos...</p>
                </div>
            )}

            {!loading && originalData.length > 0 && (
                <>
                    <div className="section">
                        <h2>📋 Datos Originales</h2>
                        <p className="section-desc">
                            Registros originales de la estación cargados desde <strong>{fileName}</strong>
                        </p>
                        <DataTable data={originalData} type="original"/>
                    </div>
                </>
            )}

            {!loading && processedData.length > 0 && (
                <div className="section">
                    <h2>📊 Datos Homogenizados (Cincominutales)</h2>
                    <p className="section-desc">
                        Datos procesados con interpolación lineal cada 5 minutos según las reglas del algoritmo
                    </p>
                    <DataTable data={processedData} type="processed"/>
                </div>
            )}

            {!loading && processedData.length > 0 && (
                <>
                    <div className="section">
                        <h2>📈 Temperatura Interpolada</h2>
                        <p className="section-desc">
                            Curva de temperatura con interpolación cincominutal. Los espacios vacíos indican periodos sin datos (ND)
                        </p>
                        <TemperatureChart 
                            processedData={processedData} 
                        />
                    </div>

                    <button className="reset-btn" onClick={handleReset}>
                        Cargar nuevo archivo
                    </button>
                </>
            )}

            {/* Tabla de Historial - Siempre visible */}
            <div className="section history-section">
                <h2>🗄️ Historial de Cálculos</h2>
                <p className="section-desc">
                    Últimos cálculos almacenados en la base de datos PostgreSQL
                </p>
                {historyLoading ? (
                    <div className="loading">
                        <div className="spinner"></div>
                        <p>Cargando historial...</p>
                    </div>
                ) : (
                    <HistoryTable history={historyData} />
                )}
            </div>
        </div>
    )
}

export default App