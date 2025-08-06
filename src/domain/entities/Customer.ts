export class Customer {
  constructor(
    private readonly id: string,
    private name: string,
    private email: string,
    private document?: string
  ) {
    if (!name.trim()) throw new Error('Name is required')
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email))
      throw new Error('Invalid email')
  }

  getName() {
    return this.name
  }

  getId() {
    return this.id
  }

  getEmail() {
    return this.email
  }

  getDocument() {
    return this.document
  }
}
