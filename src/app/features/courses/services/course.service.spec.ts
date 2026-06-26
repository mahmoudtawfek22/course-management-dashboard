import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { CourseService } from './course.service';
import { CourseInput } from '../models/course.model';
import { SEED_COURSES } from './course.seed';

const sampleInput: CourseInput = {
  courseName: 'Test Course',
  instructorName: 'Jane Doe',
  category: 'Frontend',
  duration: 10,
  price: 500,
  status: 'Draft',
  description: 'A test course.',
};

describe('CourseService', () => {
  let service: CourseService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourseService);
  });

  it('seeds demo courses on first run', async () => {
    const courses = await firstValueFrom(service.list());
    expect(courses).toHaveLength(SEED_COURSES.length);
  });

  it('returns a course by id', async () => {
    const course = await firstValueFrom(service.getById('1'));
    expect(course.courseName).toBe('Angular Fundamentals');
  });

  it('throws when a course id does not exist', async () => {
    await expect(firstValueFrom(service.getById('does-not-exist'))).rejects.toThrow();
  });

  it('creates a course with a generated id and created date', async () => {
    const created = await firstValueFrom(service.create(sampleInput));
    expect(created.id).toBeTruthy();
    expect(created.createdDate).toBeTruthy();
    expect(service.total()).toBe(SEED_COURSES.length + 1);
  });

  it('updates an existing course', async () => {
    const updated = await firstValueFrom(
      service.update('1', { ...sampleInput, courseName: 'Renamed' }),
    );
    expect(updated.id).toBe('1');
    expect(updated.courseName).toBe('Renamed');
  });

  it('removes a course', async () => {
    await firstValueFrom(service.remove('1'));
    expect(service.total()).toBe(SEED_COURSES.length - 1);
    await expect(firstValueFrom(service.getById('1'))).rejects.toThrow();
  });
});
