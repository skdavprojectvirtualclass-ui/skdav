
export type Role = 'Faculty' | 'Student';

export type Branch = 'IT' | 'ETC' | 'CIVIL' | 'MECHANICAL' | 'ELECTRICAL';

export type Semester = 'Semester 1' | 'Semester 2' | 'Semester 3' | 'Semester 4' | 'Semester 5' | 'Semester 6';

export const SemesterSubjects: Record<Semester, string[]> = {
  'Semester 1': ['Mathematics I', 'Engineering Physics', 'Basic Electrical', 'Communication Skills'],
  'Semester 2': ['Mathematics II', 'Engineering Chemistry', 'Programming in C', 'Engineering Graphics'],
  'Semester 3': ['Data Structures', 'Digital Logic Design', 'Discrete Mathematics', 'Network Theory'],
  'Semester 4': ['Database Management', 'Operating Systems', 'Computer Architecture', 'Object Oriented Programming'],
  'Semester 5': ['Web Technologies', 'Software Engineering', 'Computer Networks', 'Theory of Computation'],
  'Semester 6': ['Cloud Computing', 'Information Security', 'Machine Learning', 'Advanced Java']
};

export interface User {
  id: string;
  name: string;
  role: Role;
  branch: Branch;
  semester: Semester;
  regNumber?: string;
}

export interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Test {
  id: string;
  subject: string;
  topic: string;
  semester: Semester;
  questions: TestQuestion[];
  timer: number; // in minutes
}

export interface AttendanceRecord {
  date: string;
  status: 'Present' | 'Partial' | 'Absent';
  duration: number; // in minutes
}

export interface Material {
  id: string;
  title: string;
  type: 'PDF' | 'Video' | 'Assignment';
  url: string;
  branch: Branch;
  semester: Semester;
}
