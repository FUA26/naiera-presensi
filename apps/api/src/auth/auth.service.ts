import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Inject } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { DATABASE_CONNECTION } from '../database/database.constants';
import { users, pegawai } from '../database/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class AuthService {
  constructor(
    @Inject(DATABASE_CONNECTION) private readonly db: any,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  /**
   * Validate user credentials
   * @param username - userName from tbUser
   * @param password - userPassword from tbUser (hashed)
   * @returns User object if valid, null otherwise
   */
  async validateUser(username: string, password: string) {
    const result = await this.db
      .select({
        idtbUser: users.idtbUser,
        userName: users.userName,
        userPassword: users.userPassword,
        userLevel: users.userLevel,
        skpd: users.skpd,
        status: users.status,
        email: users.email,
      })
      .from(users)
      .where(eq(users.userName, username))
      .limit(1);

    if (result.length === 0) {
      return null;
    }

    const user = result[0];

    // Check if user is active
    if (user.status !== 1) {
      return null;
    }

    // Verify password hash
    // Note: Legacy passwords might be stored differently (MD5, plain text, etc.)
    // This is a simplified check - adapt based on your password storage
    const isValidPassword = await this.verifyPassword(password, user.userPassword);
    if (!isValidPassword) {
      return null;
    }

    return user;
  }

  /**
   * Login user and generate JWT token
   * @param username - Username
   * @param password - Password
   * @returns Login response with token
   */
  async login(username: string, password: string) {
    const user = await this.validateUser(username, password);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = {
      sub: user.idtbUser,
      username: user.userName,
      level: user.userLevel,
      skpd: user.skpd,
    };

    const token = this.jwtService.sign(payload);

    return {
      id: user.idtbUser,
      username: user.userName,
      level: user.userLevel,
      skpd: user.skpd,
      email: user.email,
      token,
    };
  }

  /**
   * Get user by ID
   * @param id - User ID
   * @returns User object
   */
  async getUserById(id: number) {
    const result = await this.db
      .select({
        idtbUser: users.idtbUser,
        userName: users.userName,
        userLevel: users.userLevel,
        skpd: users.skpd,
        status: users.status,
        email: users.email,
      })
      .from(users)
      .where(eq(users.idtbUser, id))
      .limit(1);

    return result[0] || null;
  }

  /**
   * Get current user profile
   * @param userId - User ID from JWT
   * @returns User profile
   */
  async getProfile(userId: number) {
    const user = await this.getUserById(userId);
    if (!user) {
      throw new UnauthorizedException('User not found');
    }

    // Get pegawai data if available
    let pegawaiData = null;
    if (user.skpd) {
      const pegawaiResult = await this.db
        .select()
        .from(pegawai)
        .where(eq(pegawai.skpd, user.skpd))
        .limit(1);
      pegawaiData = pegawaiResult[0] || null;
    }

    return {
      user: {
        id: user.idtbUser,
        username: user.userName,
        level: user.userLevel,
        skpd: user.skpd,
        email: user.email,
      },
      pegawai: pegawaiData,
    };
  }

  /**
   * Hash password
   * @param password - Plain password
   * @returns Hashed password
   */
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return bcrypt.hash(password, saltRounds);
  }

  /**
   * Verify password against hash
   * @param password - Plain password
   * @param hash - Hashed password
   * @returns True if password matches
   */
  private async verifyPassword(password: string, hash: string): Promise<boolean> {
    // Try bcrypt first
    try {
      return await bcrypt.compare(password, hash);
    } catch {
      // If bcrypt fails, try direct comparison (for legacy plain text passwords)
      // WARNING: This is for backward compatibility only
      // All new passwords should be hashed with bcrypt
      if (password === hash) {
        // TODO: Re-hash password with bcrypt
        return true;
      }
      return false;
    }
  }

  /**
   * Get pegawai data linked to user
   * @param skpd - SKPD ID from user
   * @returns List of pegawai in the same SKPD
   */
  async getPegawaiBySkpd(skpd: number) {
    const result = await this.db
      .select()
      .from(pegawai)
      .where(eq(pegawai.skpd, skpd))
      .limit(100);

    return result;
  }
}
