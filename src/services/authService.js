const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const supabase = require('../config/database');
const { isValidEmail, isValidPassword } = require('../utils/validators');

class AuthService {
  // naya user register karo
  async register(name, email, password) {
    // validate input
    if (!name || !email || !password) {
      throw new Error('Name, email and password are required');
    }

    if (!isValidEmail(email)) {
      throw new Error('Invalid email format');
    }

    if (!isValidPassword(password)) {
      throw new Error('Password must be at least 6 characters');
    }

    // check karo ki user already exist to nahi karta
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    // password hash karo
    const hashedPassword = await bcrypt.hash(password, 10);

    // user create karo
    const { data: user, error } = await supabase
      .from('users')
      .insert([{
        name,
        email,
        password: hashedPassword
      }])
      .select('id, name, email, created_at')
      .single();

    if (error) {
      throw new Error('Failed to create user');
    }

    return user;
  }

  // user login karo
  async login(email, password) {
    // validate input
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    // user find karo
    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error || !user) {
      throw new Error('Invalid credentials');
    }

    // password verify karo
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    // JWT token generate karo
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    };
  }
}

module.exports = new AuthService();
