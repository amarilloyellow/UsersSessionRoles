// index.ts: Archivo de ejecucion del proyecto

// Importaciones
import app from './app'
import { env } from './config/config.env'

// Funcion de arranque
async function bootstrap() {

    try {
        // Servidor express
        app.listen(env.PORT, ()=>{
            console.log(`Servidor corriendo en puerto ${env.PORT}`)
        })
    } catch (error) {
        throw error
    }
    
}

bootstrap()