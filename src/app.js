import express from "express";
import cookieParser from "cookie-parser";
import healthRouter from './routes/health.router.js';
import EventsController from './routes/events.router.js';
import sessionRouter from './routes/session.router.js';
import sessionStatelessRouter from './routes/session-stateless.router.js';

const app = express();
    app.use(express.json());
    app.use(cookieParser());

app.use('/api/health', healthRouter);
app.use('/api/events', EventsController);
app.use('/api/sessions', sessionRouter);
app.use('/api/sessions-stateless', sessionStatelessRouter);

export default app;