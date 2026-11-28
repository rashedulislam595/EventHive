import express, { type Request, type Response } from 'express'
import cors from 'cors';
import { authRoute } from './modules/auth/auth.route';
import globalErrorHandler from './middleware/error.middleware';
import { eventRoute } from './modules/events/event.route';
const app = express()

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/auth', authRoute);
app.use('/api/v1/events', eventRoute)

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!')
})

// Global Error Handling Middleware
app.use(globalErrorHandler);

export default app;