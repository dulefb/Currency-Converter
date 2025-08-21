import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { config } from 'src/app.config';
import { UserModule } from 'src/user/user.module';

@Module({
  imports:[
    JwtModule.register({
      secret: config.jwtSecret,
      signOptions:{
        expiresIn:config.jwtExpires
      }
    }),
    UserModule
  ],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}
