import { ICustomerRepository } from '@/domain/interfaces/ICustomerRepository'
import { Customer } from '@/domain/entities/Customer'

export class CustomerRepositoryMemory implements ICustomerRepository {
  private customers: Customer[] = [
    new Customer('c1', 'João Silva', 'joao@example.com'),
    new Customer('c2', 'Maria Souza', 'maria@example.com')
  ]

  async findById(id: string): Promise<Customer | null> {
    const customer = this.customers.find((c) => c.getId() === id)
    return customer || null
  }
}
