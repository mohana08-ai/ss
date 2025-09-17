import { useReducer, useCallback } from 'react';
import { TimetableState, Teacher, Subject, Classroom, StudentGroup } from '../types';
import { generateTimetable } from '../services/geminiService';

type Action =
  | { type: 'ADD_TEACHER'; payload: Teacher }
  | { type: 'REMOVE_TEACHER'; payload: string }
  | { type: 'ADD_SUBJECT'; payload: Subject }
  | { type: 'REMOVE_SUBJECT'; payload: string }
  | { type: 'ADD_CLASSROOM'; payload: Classroom }
  | { type: 'REMOVE_CLASSROOM'; payload: string }
  | { type: 'ADD_GROUP'; payload: StudentGroup }
  | { type: 'REMOVE_GROUP'; payload: string }
  | { type: 'SET_CONSTRAINTS'; payload: string }
  | { type: 'GENERATE_START' }
  | { type: 'GENERATE_SUCCESS'; payload: any }
  | { type: 'GENERATE_FAILURE'; payload: string };

const initialState: TimetableState = {
  teachers: [
      { id: 't1', name: 'Dr. Alan Grant', subjectIds: ['s1', 's4'] },
      { id: 't2', name: 'Dr. Ellie Sattler', subjectIds: ['s2'] },
      { id: 't3', name: 'Dr. Ian Malcolm', subjectIds: ['s3'] },
  ],
  subjects: [
      { id: 's1', name: 'Paleontology' },
      { id: 's2', name: 'Paleobotany' },
      { id: 's3', name: 'Chaos Theory' },
      { id: 's4', name: 'Genetics' },
  ],
  classrooms: [
      { id: 'c1', name: 'Room 101' },
      { id: 'c2', name: 'Lab A' },
      { id: 'c3', name: 'Lecture Hall B' },
  ],
  groups: [
      { id: 'g1', name: 'Grade 10A' },
      { id: 'g2', name: 'Grade 10B' },
  ],
  constraints: 'Dr. Ian Malcolm prefers not to teach before 10 AM. Paleontology and Paleobotany should have at least one lab session per week in Lab A.',
  timetable: null,
  isLoading: false,
  error: null,
};

const timetableReducer = (state: TimetableState, action: Action): TimetableState => {
  switch (action.type) {
    case 'ADD_TEACHER':
      return { ...state, teachers: [...state.teachers, action.payload] };
    case 'REMOVE_TEACHER':
      return { ...state, teachers: state.teachers.filter(t => t.id !== action.payload) };
    case 'ADD_SUBJECT':
      return { ...state, subjects: [...state.subjects, action.payload] };
    case 'REMOVE_SUBJECT':
      return { ...state, subjects: state.subjects.filter(s => s.id !== action.payload) };
    case 'ADD_CLASSROOM':
      return { ...state, classrooms: [...state.classrooms, action.payload] };
    case 'REMOVE_CLASSROOM':
      return { ...state, classrooms: state.classrooms.filter(c => c.id !== action.payload) };
    case 'ADD_GROUP':
        return { ...state, groups: [...state.groups, action.payload] };
    case 'REMOVE_GROUP':
        return { ...state, groups: state.groups.filter(g => g.id !== action.payload) };
    case 'SET_CONSTRAINTS':
        return { ...state, constraints: action.payload };
    case 'GENERATE_START':
      return { ...state, isLoading: true, error: null, timetable: null };
    case 'GENERATE_SUCCESS':
      return { ...state, isLoading: false, timetable: action.payload };
    case 'GENERATE_FAILURE':
      return { ...state, isLoading: false, error: action.payload };
    default:
      return state;
  }
};

export const useTimetableGenerator = () => {
  const [state, dispatch] = useReducer(timetableReducer, initialState);

  const addTeacher = useCallback((name: string, subjectIds: string[]) => dispatch({ type: 'ADD_TEACHER', payload: { id: Date.now().toString(), name, subjectIds } }), []);
  const removeTeacher = useCallback((id: string) => dispatch({ type: 'REMOVE_TEACHER', payload: id }), []);

  const addSubject = useCallback((name: string) => dispatch({ type: 'ADD_SUBJECT', payload: { id: Date.now().toString(), name } }), []);
  const removeSubject = useCallback((id: string) => dispatch({ type: 'REMOVE_SUBJECT', payload: id }), []);
  
  const addClassroom = useCallback((name: string) => dispatch({ type: 'ADD_CLASSROOM', payload: { id: Date.now().toString(), name } }), []);
  const removeClassroom = useCallback((id: string) => dispatch({ type: 'REMOVE_CLASSROOM', payload: id }), []);
  
  const addGroup = useCallback((name: string) => dispatch({ type: 'ADD_GROUP', payload: { id: Date.now().toString(), name } }), []);
  const removeGroup = useCallback((id: string) => dispatch({ type: 'REMOVE_GROUP', payload: id }), []);

  const setConstraints = useCallback((text: string) => dispatch({ type: 'SET_CONSTRAINTS', payload: text }), []);

  const handleGenerate = useCallback(async () => {
    dispatch({ type: 'GENERATE_START' });
    try {
      const result = await generateTimetable(state);
      const parsedResult = JSON.parse(result);
      dispatch({ type: 'GENERATE_SUCCESS', payload: parsedResult.timetable });
    } catch (error) {
      console.error(error);
      dispatch({ type: 'GENERATE_FAILURE', payload: error instanceof Error ? error.message : 'An unknown error occurred.' });
    }
  }, [state]);

  return {
    state,
    addTeacher,
    removeTeacher,
    addSubject,
    removeSubject,
    addClassroom,
    removeClassroom,
    addGroup,
    removeGroup,
    setConstraints,
    handleGenerate
  };
};