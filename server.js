import express from 'express';
import { handler } from './build/handler.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(handler);

app.listen(port, () => {
	console.log(`Listening on http://localhost:${port}`);
});
