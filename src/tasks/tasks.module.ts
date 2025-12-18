import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TasksService } from './tasks.service';
import { TasksResolver } from './tasks.resolver';

@Module({
  imports: [HttpModule],
  providers: [TasksResolver, TasksService],
})
export class TasksModule {}
