import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User } from './user.schema';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
  ) {}

  // Sign-up
  async register(body: any) {
    const { username, email, password, firstname, lastname } = body;

    if (!password) {
      throw new Error('Password is required');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new this.userModel({
      username,
      email,
      password: hashedPassword,
      firstname,
      lastname,
    });

    return user.save();
  }

  // Signin (usernameoremail)
  async login(body: any) {
    const { usernameOrEmail, password } = body;

    const user = await this.userModel.findOne({
      $or: [
        { username: usernameOrEmail },
        { email: usernameOrEmail },
      ],
    });

    if (!user) {
      throw new Error('User not found');
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      throw new Error('Wrong password');
    }

    return {
      message: 'login success',
      userId: user._id,
    };
  }

  // Get my info
  async getMe(userId: string) {
    return this.userModel
      .findById(userId)
      .select('-password');
  }

  // Edit my info 
  async updateMe(userId: string, body: any) {
    const { firstname, lastname } = body;

    return this.userModel.findByIdAndUpdate(
      userId,
      { firstname, lastname },
      { new: true },
    ).select('-password');
  }
}
