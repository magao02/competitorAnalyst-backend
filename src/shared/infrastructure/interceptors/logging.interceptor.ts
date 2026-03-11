import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { method, url } = req;

    const start = Date.now();

    console.log(`[REQ] ${method} ${url}`);

    return next.handle().pipe(
      tap(() => {
        const time = Date.now() - start;
        console.log(`[RES] ${method} ${url} - ${time}ms`);
      }),
    );
  }
}
