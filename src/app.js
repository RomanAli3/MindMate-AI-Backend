import express, { urlencoded } from 'express'
import dotenve from 'dotenv'
import cookieParser from 'cookie-parser'
import cors from 'cors';
import { apiErrorHandling } from './utils/errorMessageHandling.js';
const app=express()
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use(cors({
  origin: 'http://localhost:5173', 
  credentials: true 
}));
dotenve.config({
    path:"./.env"
})
app.use(cookieParser())
import { router } from './routes/user.routes.js'
app.use("/user",router)
import {geminiRouter} from './routes/gemini.routes.js'
app.use("/gemini",geminiRouter)
app.use(apiErrorHandling);
export {app}