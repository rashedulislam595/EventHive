import express, { type Request, type Response } from 'express'
import cors from 'cors';
import { authRoute } from './modules/auth/auth.route';
import globalErrorHandler from './middleware/error.middleware';
const app = express()

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/v1/auth', authRoute);

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!')
})

// Global Error Handling Middleware
app.use(globalErrorHandler);

export default app;