// TasksService for forwarding requests to the backend REST API
import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import type { UpdateTaskInput } from '../graphql';

@Injectable()
export class TasksService {
  private readonly BACKEND_BASE_URL =
    process.env.BACKEND_URL || 'http://localhost:3001';

  constructor(private readonly httpService: HttpService) {}

  async findAll() {
    const response = await firstValueFrom(
      this.httpService.get(`${this.BACKEND_BASE_URL}/tasks`),
    );
    return response.data;
  }

  async updateTask(id: string, input: UpdateTaskInput) {
    const response = await firstValueFrom(
      this.httpService.patch(`${this.BACKEND_BASE_URL}/tasks/${id}`, input),
    );
    return response.data;
  }
}
