import { useState } from "react";

function FileUpload({ onDataLoaded }){

    const [error, setError] = useState('')

    const handleFileChange = async (event) => {

        const file = event.target.files[0]

        if (!file) return
        try {
            const text = await file.text()
            const jsonData = JSON.parse(text)
            onDataLoaded(jsonData)
            setError('')
        }catch{
            setError('Archivo JSON inválido')
        }
    }

    return (
        <div>
            <input type="file" accept="application/json" onChange={handleFileChange}/>
            {error && <p> {error} </p>}
        </div>
    )
}