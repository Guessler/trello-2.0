import { ConflictException, Injectable } from '@nestjs/common';
import { CreateAuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { Repository } from 'typeorm';
import { User } from 'src/user/entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(dto: CreateAuthDto) {
    const exists = await this.userRepo.findOneBy({ email: dto.email });

    if (exists) {
      throw new ConflictException('Пользователь с таким email уже существует');
    }

    // const hashedPassword: string = await bcrypt.hash(dto.password, 10);

    // const payload = { sub: exists?.id || 'temp', email: dto.email }; // sub подставится после save, пока placeholder
    // const accessToken = this.jwtService.sign(payload, { expiresIn: '15m' });
    // const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });
    // const tokenExpires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  }

  findAll() {
    return `This action returns all auth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
