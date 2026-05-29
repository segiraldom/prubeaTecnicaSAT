const API_URL = 'http://localhost:8000'

export async function homogenizeData(data){

    const response = await fetch(
        `${API_URL}/homogenize`,
        {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(data)})

    return await response.json()
}

export async function getHistory() {

    const response = await fetch(`${API_URL}/history`)

    return await response.json()
}
