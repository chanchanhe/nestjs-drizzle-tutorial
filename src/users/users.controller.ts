import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateProfileRequest } from 'src/users/dto/create-profile.request';
import { CreateUserRequest } from 'src/users/dto/create-user.request';
import { UsersService } from 'src/users/users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async getUsers() {
    return this.usersService.getUsers();
  }

  @Post('profile')
  async createProfile(@Body() request: CreateProfileRequest) {
    return this.usersService.createProfile(request);
  }

  @Post()
  async createUser(@Body() request: CreateUserRequest) {
    return this.usersService.createUser(request);
  }
}
