import React from 'react'
import ReactDOM from 'react-dom/client'
import { ListaArticulos } from '../articulo/articuloList.js'

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <div className="container mt-4">
            <ListaArticulos />
        </div>
    </React.StrictMode>,
)