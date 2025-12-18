// TasksService for forwarding requests to the backend REST API
import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import type { UpdateTaskInput } from '../graphql';
// NestJS 的 HttpService 返回的是 Observable (RxJS)，
// 我们需要用 firstValueFrom 把它转成 Promise，
// 因为 GraphQL Resolver 更喜欢 Promise。

@Injectable()
export class TasksService {
  private readonly BACKEND_URL = 'http://localhost:3001/tasks'; //TODO: 后端 REST API 的 URL

  constructor(private readonly httpService: HttpService) {}

  async findAll() {
    const response = await firstValueFrom(
      this.httpService.get(this.BACKEND_URL),
    );
    return response.data;
  }

  async updateTask(id: string, input: UpdateTaskInput) {
    const response = await firstValueFrom(
      this.httpService.patch(`${this.BACKEND_URL}/${id}`, input),
    );
    return response.data;
  }
}
