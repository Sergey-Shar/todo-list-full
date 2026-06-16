import cors from 'cors';
import express, { type Express } from 'express';

export const createApp = (): Express => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.get('/', (_request, response) => {
    response.json({
      name: 'todo-list-server',
      status: 'ok',
    });
  });

  app.get('/health', (_request, response) => {
    response.json({
      status: 'ok',
    });
  });

  return app;
};
