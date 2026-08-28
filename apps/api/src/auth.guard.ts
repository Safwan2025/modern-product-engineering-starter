import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";

@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context
      .switchToHttp()
      .getRequest<{ headers: { authorization?: string } }>();
    const expected = process.env.DEMO_AUTH_TOKEN ?? "demo-local-token";
    if (request.headers.authorization !== `Bearer ${expected}`) {
      throw new UnauthorizedException("A valid bearer token is required");
    }
    return true;
  }
}
