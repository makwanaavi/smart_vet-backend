import { HttpStatus } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import * as logger from '../logger/logger';

export function loggingMiddleware(): Prisma.Middleware {
  return async (params, next) => {
    const before = Date.now();

    const result = await next(params);

    const after = Date.now();

    logger.log(
      `Prisma Query ${params.model}.${params.action} took ${after - before}ms`,
    );

    return result;
  };
}

export const checkFileSize = (
  createReadStream,
  maxSize: number,
  type: string,
) =>
  new Promise((resolves, rejects) => {
    let filesize = 0;
    const stream = createReadStream();
    stream.on('data', (chunk: Buffer) => {
      filesize += chunk.length;
      if (filesize > maxSize) {
        rejects({
          status: HttpStatus.BAD_REQUEST,
          message: `${type} too large. ${type} must be less than ${
            type === 'image' ? 10 : 60
          } megabytes.`,
        });
      }
    });
    stream.on('end', () => resolves(filesize));
    stream.on('error', rejects);
  });
