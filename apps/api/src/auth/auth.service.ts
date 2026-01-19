import { Injectable, Inject } from '@nestjs/common';
import { DATABASE_CONNECTION } from '../database/database.constants';
import { users, pegawai } from '../database/schema';
import { eq, and } from 'drizzle-orm';

@Injectable()
export class AuthService {
  constructor(@Inject(DATABASE_CONNECTION) private readonly db: any) {}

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

    // TODO: Verify password hash
    // For now, just return user (implement proper password verification)
    // const isValidPassword = await bcrypt.compare(password, user.userPassword);
    // if (!isValidPassword) return null;

    return user;
  }

  /**
   * Get user by ID
   * @param id - User ID
   * @returns User object
   */
  async getUserById(id: number) {
    const result = await this.db
      .select()
      .from(users)
      .where(eq(users.idtbUser, id))
      .limit(1);

    return result[0] || null;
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
