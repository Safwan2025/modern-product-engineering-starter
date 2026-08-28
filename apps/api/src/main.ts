import { randomUUID } from "node:crypto";
import { Logger, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";

import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.enableCors({ origin: process.env.WEB_ORIGIN ?? "http://localhost:8080" });
  app.use(
    (
      request: { headers: Record<string, string> },
      response: { setHeader(name: string, value: string): void },
      next: () => void,
    ) => {
      const requestId = request.headers["x-request-id"] ?? randomUUID();
      response.setHeader("x-request-id", requestId);
      next();
    },
  );
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  const port = Number(process.env.PORT ?? 3000);
  await app.listen(port);
  Logger.log(JSON.stringify({ event: "api_started", port }), "Bootstrap");
}

void bootstrap();
