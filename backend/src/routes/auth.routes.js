import express from 'express';
import { foodPartnerLogin, foodPartnerLogout, foodPartnerRegister, login, logout, register } from '../controllers/auth.controllers.js';

const router = express.Router();
// user Api's
router.post('/register', register);
router.post('/login', login);
router.post('/logout',logout);


// food partner Api's

router.post('/foodpartner/register', foodPartnerRegister);
router.post('/foodpartner/login', foodPartnerLogin);
router.post('/foodpartner/logout', foodPartnerLogout);


export default router;