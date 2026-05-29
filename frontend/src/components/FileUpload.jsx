import { useState, useRef } from "react";

function FileUpload({ onDataLoaded }){

    const [error, setError] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const fileInputRef = useRef(null)

    const handleFileChange = async (event) => {

        const file = event.target.files[0]

        if (!file) return

        if (!file.name.endsWith('.json')) {
            setError('Solo se permiten archivos JSON')
            setSelectedFile(null)
            return
        }

        setSelectedFile(file)
        setError('')

        try {
            const text = await file.text()
            
            if (!text || text.trim() === '') {
                setError('El archivo está vacío')
                return
            }

            const jsonData = JSON.parse(text)

            if (!jsonData.records || !Array.isArray(jsonData.records)) {
                setError('El JSON debe contener un campo "records" con un array de datos')
                return
            }

            if (!jsonData.variables || !Array.isArray(jsonData.variables)) {
                setError('El JSON debe contener un campo "variables" con la lista de variables')
                return
            }

            onDataLoaded(jsonData, file.name)
            setError('')
        } catch (e) {
            if (e instanceof SyntaxError) {
                setError('Archivo JSON inválido: verifique el formato del archivo')
            } else {
                setError('Error al leer el archivo: ' + e.message)
            }
            setSelectedFile(null)
        }
    }

    const handleReset = () => {
        setSelectedFile(null)
        setError('')
        if (fileInputRef.current) {
            fileInputRef.current.value = ''
        }
    }

    return (
        <div className="file-upload">
            <div className="upload-area">
                <input 
                    type="file" 
                    accept=".json,application/json" 
                    onChange={handleFileChange}
                    ref={fileInputRef}
                    id="file-input"
                />
                <label htmlFor="file-input" className="upload-label">
                    {selectedFile ? selectedFile.name : 'Seleccionar archivo JSON'}
                </label>
                {selectedFile && (
                    <button className="clear-btn" onClick={handleReset}>
                        Limpiar
                    </button>
                )}
            </div>
            <p className="upload-hint">
                Selecciona un archivo JSON con los datos de la estación meteorológica
            </p>
            <p className="upload-examples">
                Archivos de ejemplo disponibles: <code>data/estacion_ejemplo.json</code> y <code>data/estacion_larga.json</code>
            </p>
            {error && <p className="upload-error"> {error} </p>}
        </div>
    )
}

export default FileUpload