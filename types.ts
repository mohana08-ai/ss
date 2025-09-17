export interface BaseEntity {
  id: string;
  name: string;
}

export interface Teacher extends BaseEntity {
  subjectIds: string[];
}
export type Subject = BaseEntity;
export type Classroom = BaseEntity;
export type StudentGroup = BaseEntity;

export interface TimetableSlot {
  period: number;
  subject: string;
  teacher: string;
  classroom: string;
  group: string;
}

export interface TimetableDay {
  day: 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday';
  slots: TimetableSlot[];
}

export type Timetable = TimetableDay[];

export interface TimetableState {
  teachers: Teacher[];
  subjects: Subject[];
  classrooms: Classroom[];
  groups: StudentGroup[];
  constraints: string;
  timetable: Timetable | null;
  isLoading: boolean;
  error: string | null;
}
