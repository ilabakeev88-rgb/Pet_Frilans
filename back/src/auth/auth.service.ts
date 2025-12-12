import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { JwtService } from '@nestjs/jwt';
import { CreateUserDto, LoginDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) {}

    // регистрация
    async register(dto: CreateUserDto) {
        const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
        if (existing) throw new BadRequestException('User with this email already exists');

        const hashedPassword = await bcrypt.hash(dto.password, 10);

        const user = await this.prisma.user.create({
            data: {
                email: dto.email,
                password: hashedPassword,
                role: dto.role,
            },
        });

        return {
            message: 'User registered successfully',
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
            },
        };
    }

    // логин
    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
        if (!user) throw new UnauthorizedException('Invalid credentials');

        const validPassword = await bcrypt.compare(dto.password, user.password);
        if (!validPassword) throw new UnauthorizedException('Invalid credentials');

        const token = this.jwtService.sign({ userId: user.id, role: user.role });
        return { accessToken: token };
    }
}