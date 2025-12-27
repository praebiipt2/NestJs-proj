import { Body, Controller, Get, Patch, Post, Query } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('register')
  register(@Body() body: any) {
    return this.userService.register(body);
  }

  @Post('login')
  login(@Body() body: any) {
    return this.userService.login(body);
  }

  @Get('me')
  getMe(@Query('id') id: string) {
    return this.userService.getMe(id);
  }

  @Patch('me')
  updateMe(@Query('id') id: string, @Body() body: any) {
    return this.userService.updateMe(id, body);
  }
}
