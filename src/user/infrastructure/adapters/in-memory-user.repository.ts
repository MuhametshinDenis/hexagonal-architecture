import { UserRepositoryPort } from '../../application/ports/user.repository.port';
import { User } from '../../domain/entity/user.entity';
import { Injectable } from '@nestjs/common';

@Injectable()
export class InMemoryUserRepository implements UserRepositoryPort {
  private readonly users: Map<string, User> = new Map();

  public delete(id: string): void {
    this.users.delete(id);
  }

  public findAll(): User[] {
    return Array.from(this.users.values());
  }

  public findByEmail(email: string): User | null {
    const users = Array.from(this.users.values());
    return users.find((user) => user.getEmail().getValue() === email) || null;
  }

  public findById(id: string): User | null {
    return this.users.get(id) || null;
  }

  public save(user: User): User {
    this.users.set(user.getId().getValue(), user);
    return user;
  }
}
