// Extraer variables de entorno del archivo `.env`, valores por defecto si no existen

// Importaciones
import 'dotenv/config'

// exportar valores
export const env = {
    PORT: process.env.PORT || 3000, // puerto del servidor de express
    DATABASE_FILENAME: process.env.DATABASE_FILENAME || 'database.sqlite', // nombre del archivo de la base de datos
    SECRET_KEY: process.env.SECRET_KEY || "Paloma", // llave secreta por default
    NODE_ENV: 'dev' // Tipo de ejecucion
}