import { Hono } from 'hono';
import auth from '@/routes/auth';
const app = new Hono();
const routes = [auth];
routes.forEach((route) => {
    app.basePath('/api').route('/', route);
});
export default app;
