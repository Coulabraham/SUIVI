import type { INestApplication } from '@nestjs/common';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { createApp } from '../backend/dist/create-app.js';

let appPromise: Promise<INestApplication> | undefined;

function getApp(): Promise<INestApplication> {
  appPromise ??= createApp().then(async (app) => {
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
