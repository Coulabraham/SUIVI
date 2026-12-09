import type { INestApplication } from '@nestjs/common';
import type { IncomingMessage, ServerResponse } from 'node:http';

let appPromise: Promise<INestApplication> | undefined;

async function getApp(): Promise<INestApplication> {
  appPromise ??= import('../backend/dist/create-app.js')
    .then(({ createApp }) => createApp())
    .then(async (app) => {
      await app.init();
      return app;
    });
  return appPromise;
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const app = await getApp();
  const express = app.getHttpAdapter().getInstance() as (
    request: IncomingMessage,
    response: ServerResponse,
  ) => void;
  express(req, res);
}
