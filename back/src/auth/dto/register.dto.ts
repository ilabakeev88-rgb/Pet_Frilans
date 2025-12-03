export class RegisterDto {
    email: string;
    password: string;
    role: "CLIENT" | "FREELANCER"
}