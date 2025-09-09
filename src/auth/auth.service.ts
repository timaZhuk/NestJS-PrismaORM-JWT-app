import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

//here the main business logic
@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  //----REGISTRATION of new user
  async register(registerDto: RegisterDto) {
    const { email, password } = registerDto;
    //--check if user is exists
    const existingUser = await this.prisma.user.findUnique({
      where: { email },
    });
    if (existingUser) {
      throw new ConflictException(
        'User already exists! Please try with a different email',
      );
    }
    //---hash the password hash(password, salt)
    const hashedPassword = await bcrypt.hash(password, 10);
    //---create a new user
    const newlyCreatedUser = await this.prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
    //return user object without the password field
    const { password: _, ...result } = newlyCreatedUser;
    return result;
  }

  //---LOGIN user
  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    //----find the current user by email as email is an unique property
    const user = await this.prisma.user.findUnique({
      where: { email },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid credentails! Please try agian');
    }
    // --- verify the password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentails! Please try agian');
    }
    // -- create a token
    const token = this.jwtService.sign({ userId: user.id });
    // -- send user object without password
    const { password: _, ...result } = user;

    //return  user object with token
    return { ...result, token };
  }
}

// --- DTO - data transfer object
