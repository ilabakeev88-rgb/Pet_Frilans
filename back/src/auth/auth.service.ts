import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import { CreateUserDto } from './dto/register.dto';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService) {}

    async register(dto: CreateUserDto) {
        const existing = await this.prisma.user.findUnique({
            where: { email: dto.email },
        });

        if (existing) {
            throw new BadRequestException('User with this email already exists');
        }
        const hashedPassword = await bcrypt.hash(dto.password, 10);

        // @ts-ignore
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
}
