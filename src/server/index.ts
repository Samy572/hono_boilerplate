import app from '@/main';
import { serve } from '@hono/node-server';
import { env } from '@/lib/env';

serve(
	{
		fetch: app.fetch,
		port: env.PORT,
	},
	(info) => {
		console.log(`Server is running on http://localhost:${info.port} 🔥`);
	},
);
