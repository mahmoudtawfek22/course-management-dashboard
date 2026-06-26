import { Routes } from '@angular/router';

import { unsavedChangesGuard } from '../../core/guards/unsaved-changes.guard';
import { CourseDetailsPage } from './pages/course-details/course-details';
import { CourseFormPage } from './pages/course-form/course-form';
import { CourseListPage } from './pages/course-list/course-list';

// `new` must come before `:id` so it isn't matched as a course id
export const COURSES_ROUTES: Routes = [
  {
    path: '',
    component: CourseListPage,
    title: 'Courses · Course Management',
  },
  {
    path: 'new',
    component: CourseFormPage,
    title: 'Add Course · Course Management',
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: ':id/edit',
    component: CourseFormPage,
    title: 'Edit Course · Course Management',
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: ':id',
    component: CourseDetailsPage,
    title: 'Course Details · Course Management',
  },
];
