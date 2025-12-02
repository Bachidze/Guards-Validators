import { BadRequestException, CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import {Observable} from "rxjs"


@Injectable()
export class HasPermissonGuard implements CanActivate {
    canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const request = context.switchToHttp().getRequest()
        const passwrod = request.headers["password"]
        if(!passwrod || passwrod !== "12345") throw new BadRequestException()
        return true
    }
}