// Resolver for handling GraphQL requests and forwarding them to TasksService
import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { TasksService } from './tasks.service';
import type { UpdateTaskInput } from '../graphql';

@Resolver('Task')
export class TasksResolver {
  constructor(private readonly tasksService: TasksService) {}

  @Query('tasks')
  async getTasks() {
    return this.tasksService.findAll();
  }

  @Mutation('updateTask')
  async updateTask(
    @Args('id') id: string,
    @Args('input') input: UpdateTaskInput,
  ) {
    return this.tasksService.updateTask(id, input);
  }
}
