// Configuracion de express

// Importaciones
import express, { Application, Request, Response } from 'express';

// Instancia de express
const app: Application = express()

//middlewares
app.use(express.json())

// Rutas..
app.get('/', (res: Response) => {
    res.send(`
        <h1> Hola Mundo </h1>
        `)
})

// exportamos la instancia
export default app