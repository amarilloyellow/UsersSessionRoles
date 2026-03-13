// Conexion a la base de datos

//importaciones
import sqlite from 'sqlite3'
import { env } from '../config/config.env'

// Instancia de la base de datos
let db:sqlite.Database

export const connectDatabase = (): Promise<void>=> {

    // Retornamos Promesa
    return new Promise((res, rej)=> {

        db = new sqlite.Database(env.DATABASE_FILENAME, (error: Error | null) => {
            // Si falla algo
            if (error) {
                rej(error)
            } else {
                console.log(`Conectado a '${env.DATABASE_FILENAME}'`)
                res()
            }
        })

    })
}

export const getDatabase = (): sqlite.Database => {
    // Si no se ha creado la instancia
    if (!db) {
        throw new Error('Intentaste Obtener la Base de Datos antes de Conectarla')
    } else {
        return db
    }
}
