import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseDto {
  @ApiProperty({
    description: 'Success status',
    example: true,
  })
  success: boolean;

  @ApiProperty({
    description: 'Response message',
    example: 'Login successful',
  })
  message: string;

  @ApiProperty({
    description: 'Authentication data',
    type: 'object',
    properties: {
      user: {
        type: 'object',
        properties: {
          id: { type: 'number', example: 1 },
          username: { type: 'string', example: 'admin' },
          level: { type: 'string', example: '1' },
          skpd: { type: 'number', example: 1 },
        },
      },
      token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...' },
    },
  })
  data: {
    user: {
      id: number;
      username: string;
      level: string;
      skpd: number;
    };
    token: string;
  };
}

export class UserResponseDto {
  @ApiProperty({
    description: 'User ID',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'Username',
    example: 'admin',
  })
  username: string;

  @ApiProperty({
    description: 'User level (1, 2, 3, etc)',
    example: '1',
  })
  level: string;

  @ApiProperty({
    description: 'SKPD ID',
    example: 1,
  })
  skpd: number;

  @ApiProperty({
    description: 'User email',
    example: 'admin@example.com',
    required: false,
  })
  email?: string;
}
