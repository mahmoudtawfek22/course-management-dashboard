import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';

import { StorageService } from '../../../core/services/storage.service';
import { Course, CourseInput } from '../models/course.model';
import { SEED_COURSES } from './course.seed';

const STORAGE_KEY = 'cmd.courses';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly storage = inject(StorageService);

  private readonly _courses = signal<Course[]>(this.restore());

  readonly courses = this._courses.asReadonly();
  readonly total = computed(() => this._courses().length);

  list(): Observable<Course[]> {
    return of(this._courses());
  }

  getById(id: string): Observable<Course> {
    const course = this._courses().find((c) => c.id === id);
    if (!course) {
      return throwError(() => new Error(`Course with id "${id}" was not found.`));
    }
    return of(course);
  }

  create(input: CourseInput): Observable<Course> {
    const course: Course = {
      ...input,
      id: this.generateId(),
      createdDate: new Date().toISOString(),
    };
    this._courses.update((courses) => [course, ...courses]);
    this.persist();
    return of(course);
  }

  update(id: string, input: CourseInput): Observable<Course> {
    const existing = this._courses().find((c) => c.id === id);
    if (!existing) {
      return throwError(() => new Error(`Course with id "${id}" was not found.`));
    }
    const updated: Course = { ...existing, ...input };
    this._courses.update((courses) => courses.map((c) => (c.id === id ? updated : c)));
    this.persist();
    return of(updated);
  }

  remove(id: string): Observable<void> {
    this._courses.update((courses) => courses.filter((c) => c.id !== id));
    this.persist();
    return of(undefined);
  }

  private restore(): Course[] {
    const stored = this.storage.get<Course[] | null>(STORAGE_KEY, null);
    if (stored && Array.isArray(stored)) {
      return stored;
    }
    this.storage.set(STORAGE_KEY, SEED_COURSES);
    return SEED_COURSES;
  }

  private persist(): void {
    this.storage.set(STORAGE_KEY, this._courses());
  }

  private generateId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.floor(Math.random() * 1_000_000)}`;
  }
}
