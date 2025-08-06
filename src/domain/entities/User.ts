export class User {
  private readonly MIN_PASSWORD_LENGTH = 6

  constructor(
    private readonly id: string,
    private name: string,
    private email: string,
    private password: string,
    private role: 'admin' | 'cashier'
  ) {
    if (!name.trim()) throw new Error('Name is required')
    if (!email.trim()) throw new Error('Email is required')
    if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Invalid email')
    if (!this.validatePassword(password))
      throw new Error(
        'Invalid Password: Password must be at least 6 characters long.'
      )
  }

  validatePassword(password: string) {
    return password.trim().length >= this.MIN_PASSWORD_LENGTH
  }

  getId() {
    return this.id
  }

  getName() {
    return this.name
  }

  getEmail() {
    return this.email
  }

  getPassword() {
    return this.password
  }

  getRole() {
    return this.role
  }
}
