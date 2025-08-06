import { IUserRepository } from '@/domain/interfaces/IUserRepository'
import { User } from '@/domain/entities/User'

export class UserRepositoryMemory implements IUserRepository {
  private users: User[] = [
    new User('u1', 'Vendedor 1', 'vendedor@example.com', '123456', 'cashier'),
    new User('u2', 'Admin', 'admin@example.com', 'admin123', 'admin')
  ]

  async findById(id: string): Promise<User | null> {
    const user = this.users.find((u) => u.getId() === id)
    return user || null
  }
}
