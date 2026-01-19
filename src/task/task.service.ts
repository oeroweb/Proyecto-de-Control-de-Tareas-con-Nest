import { Injectable } from '@nestjs/common';
import { Task, TaskStatus } from './entities/task.entity';
import { UpdateTaskDto } from './dto/task.dto';

@Injectable()
export class TaskService {
  private tasks: Task[] = [
    {
      id: '1',
      title: 'First Task',
      description: 'This is the first task',
      status: TaskStatus.PENDING,
    },
  ];
  getAllTaks() {
    return this.tasks;
  }

  createTask(title: string, description: string) {
    console.log(title, description);
    const task = {
      id: new Date().getTime().toString(),
      title,
      description,
      status: TaskStatus.PENDING,
    };
    this.tasks.push(task);

    return task;
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  updateTaskS(id: string, updateTask: UpdateTaskDto): Task | undefined {
    const task = this.getTaskById(id);
    if (task) {
      task.title = updateTask.title || task.title;
      task.description = updateTask.description || task.description;
      task.status = updateTask.status || task.status;
    }
    return task;
  }

  deleteTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id !== id);
  }
}
