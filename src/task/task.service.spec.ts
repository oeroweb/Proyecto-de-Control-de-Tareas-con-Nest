import { TaskService } from './task.service';
import { TaskStatus } from './entities/task.entity';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    service = new TaskService();
  });

  it('should return the initial seeded task list with PENDING status', () => {
    const tasks = service.getAllTaks();

    expect(Array.isArray(tasks)).toBe(true);
    expect(tasks.length).toBeGreaterThanOrEqual(1);

    const first = tasks[0];
    expect(first).toMatchObject({
      id: '1',
      title: 'First Task',
      description: 'This is the first task',
      status: TaskStatus.PENDING,
    });
  });

  it('should create a task with default PENDING status and add it to the list', () => {
    const before = service.getAllTaks().length;

    const created = service.createTask('New Task', 'New Description');

    expect(created).toMatchObject({
      title: 'New Task',
      description: 'New Description',
      status: TaskStatus.PENDING,
    });
    expect(typeof created.id).toBe('string');
    expect(created.id).not.toBe('1');

    const after = service.getAllTaks().length;
    expect(after).toBe(before + 1);
  });

  it('should get a task by id when it exists', () => {
    const created = service.createTask('Lookup', 'Find me');

    const found = service.getTaskById(created.id);

    expect(found).toBeDefined();
    expect(found).toMatchObject({
      id: created.id,
      title: 'Lookup',
      description: 'Find me',
      status: TaskStatus.PENDING,
    });
  });

  it('should update title, description, and status for an existing task', () => {
    const created = service.createTask('Old', 'Old desc');

    const updated = service.updateTaskS(created.id, {
      title: 'New',
      description: 'New desc',
      status: TaskStatus.DONE,
    });

    expect(updated).toBeDefined();
    expect(updated).toMatchObject({
      id: created.id,
      title: 'New',
      description: 'New desc',
      status: TaskStatus.DONE,
    });
  });

  it('should apply partial updates and preserve unspecified fields', () => {
    const created = service.createTask('Keep Title', 'Keep Desc');

    const partiallyUpdated = service.updateTaskS(created.id, {
      status: TaskStatus.IN_PROGRESS,
    });

    expect(partiallyUpdated).toBeDefined();
    expect(partiallyUpdated).toMatchObject({
      id: created.id,
      title: 'Keep Title',
      description: 'Keep Desc',
      status: TaskStatus.IN_PROGRESS,
    });
  });

  it('should return undefined when updating a non-existing task', () => {
    const result = service.updateTaskS('non-existing-id', {
      title: 'Nope',
    });
    expect(result).toBeUndefined();
  });

  it('should delete an existing task by id', () => {
    const created = service.createTask('To Delete', 'Remove me');
    const sizeBefore = service.getAllTaks().length;

    service.deleteTask(created.id);

    const sizeAfter = service.getAllTaks().length;
    expect(sizeAfter).toBe(sizeBefore - 1);
    expect(service.getTaskById(created.id)).toBeUndefined();
  });

  it('should be idempotent when deleting a non-existing task', () => {
    const sizeBefore = service.getAllTaks().length;

    service.deleteTask('does-not-exist');

    const sizeAfter = service.getAllTaks().length;
    expect(sizeAfter).toBe(sizeBefore);
  });
});
