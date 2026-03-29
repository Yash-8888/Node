import express from 'express'
import { UserLogin, UserSignup } from './Server.js'

const router = express.Router()

router.get('/login', UserLogin)
router.get('/signup', UserSignup)

export default router