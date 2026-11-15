import { Router } from "express";

import { authMiddleware } from "../middlewares/auth.middleware.js";

import { SessionStatelessController } from "../controllers/session-stateless.controller.js"; 

const router = Router();

router.post('/login', SessionStatelessController.login);
router.get('/current', authMiddleware, SessionStatelessController.current);

export default router;