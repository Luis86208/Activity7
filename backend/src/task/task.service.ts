import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { CreateTaskDto } from './create-task.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepo: Repository<Task>,
  ) {}

  findAll(): Promise<Task[]> {
    return this.taskRepo.find();
  }

  async create(task: CreateTaskDto): Promise<Task> {
    const newTask = this.taskRepo.create({
      title: task.title || 'Untitled Task',
      column: task.column || 'Research',
      status: task.status || 'Open',
      progress: task.progress || '0%',
      due: task.deadline || null, // now valid
    });

    return await this.taskRepo.save(newTask);
  }

  async update(id: number, task: Partial<Task>): Promise<Task> {
    await this.taskRepo.update(id, task);

    const updatedTask = await this.taskRepo.findOneBy({ id });

    if (!updatedTask) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return updatedTask;
  }

  async remove(id: number): Promise<void> {
    await this.taskRepo.delete(id);
  }
}
