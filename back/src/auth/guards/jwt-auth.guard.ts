import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(
        private jwtService: JwtService,
        private prisma: PrismaService,
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers['authorization'];
        if (!authHeader) throw new UnauthorizedException('No token provided');

        const token = authHeader.split(' ')[1];
        if (!token) throw new UnauthorizedException('Malformed token');

        try {
            const payload: any = this.jwtService.verify(token);
            const user = await this.prisma.user.findUnique({ where: { id: payload.userId } });
            if (!user) throw new UnauthorizedException('User not found');

            request.user = user; // сохраняем пользователя в запросе
            return true;
        } catch {
            throw new UnauthorizedException('Invalid token');
        }
    }
}