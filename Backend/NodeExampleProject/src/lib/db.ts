import { Pool } from '../../node_modules/@types/pg'
import { env } from '../config/env'

export const pool  = new Pool({
    connectionString:env.DATABASE_URL,
})