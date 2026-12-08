import { Router } from "express";

import { SessionController } from "../controllers/session.controller.js"; 
// import { SessionStatelessController } from "../controllers/session-stateless.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";

const router = Router();

router.post('/register', SessionController.register);
router.post('/login', SessionController.login);
router.post('/logout', SessionController.logout);
router.get('/current', authMiddleware, SessionController.current);

// Stateless
router.post('/stateless/login', SessionController.loginStateless);

export default router;