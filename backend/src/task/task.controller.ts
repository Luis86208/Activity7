import { Controller, Get, Post, Body, Param, Delete, Put } from '@nestjs/common';
import { TaskService } from './task.service';
import { Task } from './task.entity';

@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  getAll(): Promise<Task[]> {
    return this.taskService.findAll();
  }

 @Post()
create(@Body() body: any) {
  console.log("POST BODY:", body);
  return this.taskService.create(body);
 }

  @Put(':id')
  update(@Param('id') id: string, @Body() task: Partial<Task>): Promise<Task> {
    return this.taskService.update(Number(id), task);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.taskService.remove(Number(id));
  }

}
