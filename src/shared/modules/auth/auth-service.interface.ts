export interface AuthService {
  createToken(userId: string): Promise<string>;
  verifyToken(token: string): Promise<string>;
}
