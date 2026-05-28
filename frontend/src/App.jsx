import { useState } from "react";

import FileUpload from './components/FileUpload'
import DataTable from "./components/DataTable";
import TemperatureChart from "./components/TemperatureChart";

import { homogenizeData } from "./services/api";

function App(){
    
    const [originalData, setOriginalData] = useState([])
    const [processedData, setProcessedData] = useState([])
    const [loading, setLoading] = useState(false)

    const handleDataLoaded = async (jsonData) => {
        
        setOriginalData(jsonData.records)
        setLoading(true)
        
        try {
            const response = await homogenizeData(jsonData)
            setProcessedData(response.data)
        }catch(error) {
            console.error(error)
        }

        setLoading(false)
    }

    return (
        <div className="container">
            <h1>Homogenización Climática</h1>
            <FileUpload onDataLoaded={handleDataLoaded}/>
            {
                loading && <p>Procesando...</p>
            }
            {
                originalData.length > 0 && (
                    <>
                    <h2>Datos Originales</h2>
                    <DataTable data={originalData}/>
                    </>
                )
            }
            {
                processedData.length > 0 && (
                    <>
                    <h2>Datos Homogenizados</h2>
                    <DataTable data={processedData}/>
                    <h2>Gráfica de Temperatura</h2>
                    <TemperatureChart data={processedData}/>
                    </>
                )
            }
        </div>
    )
}

export default App