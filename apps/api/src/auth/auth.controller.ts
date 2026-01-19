import { Controller, Post, Body, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(
    @Body() loginDto: { username: string; password: string },
  ) {
    // TODO: Implement JWT token generation
    const user = await this.authService.validateUser(
      loginDto.username,
      loginDto.password,
    );

    if (!user) {
      return { success: false, message: 'Invalid credentials' };
    }

    // TODO: Generate JWT token
    return {
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.idtbUser,
          username: user.userName,
          level: user.userLevel,
          skpd: user.skpd,
        },
        // token: this.jwtService.sign({ ... }),
      },
    };
  }

  @Post('logout')
  @ApiOperation({ summary: 'Logout user' })
  @ApiResponse({ status: 200, description: 'Logout successful' })
  async logout() {
    // TODO: Implement token invalidation if needed
    return {
      success: true,
      message: 'Logout successful',
    };
  }
}
