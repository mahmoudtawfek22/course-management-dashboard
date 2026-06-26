export type CourseStatus = 'Active' | 'Draft' | 'Archived';

export const COURSE_STATUSES: readonly CourseStatus[] = ['Active', 'Draft', 'Archived'] as const;

export const COURSE_CATEGORIES = [
  'Frontend',
  'Backend',
  'Design',
  'Mobile',
  'DevOps',
  'Data Science',
] as const;

export type CourseCategory = (typeof COURSE_CATEGORIES)[number];

export interface Course {
  id: string;
  courseName: string;
  instructorName: string;
  category: string;
  duration: number; // hours
  price: number;
  status: CourseStatus;
  description?: string;
  createdDate: string;
}

export type CourseInput = Omit<Course, 'id' | 'createdDate'>;

export type StatusFilter = CourseStatus | 'All';

export type SortableField =
  | 'courseName'
  | 'instructorName'
  | 'category'
  | 'duration'
  | 'price'
  | 'status'
  | 'createdDate';

export type SortDirection = 'asc' | 'desc';

export interface CourseQuery {
  search: string;
  status: StatusFilter;
  sortBy: SortableField;
  sortDir: SortDirection;
  page: number;
  pageSize: number;
}

export const DEFAULT_QUERY: CourseQuery = {
  search: '',
  status: 'All',
  sortBy: 'createdDate',
  sortDir: 'desc',
  page: 1,
  pageSize: 8,
};
