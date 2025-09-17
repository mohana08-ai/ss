import React, { useState, memo } from 'react';
import { Teacher, Subject, Classroom, StudentGroup } from '../types';
import Card from './common/Card';
import Button from './common/Button';

// This component is now only for Subjects, Classrooms, and Groups
interface InputListProps<T extends { id: string; name: string }> {
  items: T[];
  onRemove: (id: string) => void;
  title: string;
  onAdd: (name: string) => void;
  placeholder: string;
}

const InputListComponent = <T extends { id: string; name: string }>(
  { items, onRemove, title, onAdd, placeholder }: InputListProps<T>
) => {
  const [newItemName, setNewItemName] = useState('');

  const handleAdd = () => {
    if (newItemName.trim()) {
      onAdd(newItemName.trim());
      setNewItemName('');
    }
  };

  const handleItemClick = (item: T) => {
    setNewItemName(item.name);
    onRemove(item.id);
  };

  return (
    <div>
      <h3 className="text-lg font-semibold text-slate-200 mb-2">{title}</h3>
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={newItemName}
          onChange={(e) => setNewItemName(e.target.value)}
          placeholder={placeholder}
          className="flex-grow p-2 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-slate-700 text-white placeholder-slate-400"
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
        <Button onClick={handleAdd}>Add</Button>
      </div>
      <ul className="space-y-2 max-h-48 overflow-y-auto pr-2">
        {items.map((item, index) => (
          <li
            key={item.id}
            className="flex justify-between items-center bg-slate-700 p-2 rounded-md cursor-pointer transition-colors hover:bg-slate-600 animate-item-enter"
            style={{ animationDelay: `${index * 30}ms`, animationFillMode: 'backwards' }}
            onClick={() => handleItemClick(item)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleItemClick(item)}
            tabIndex={0}
            role="button"
            aria-label={`Edit ${item.name}`}
          >
            <span className="text-slate-200">{item.name}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(item.id);
              }}
              className="text-slate-500 hover:text-red-500 font-bold text-xl transition-colors"
              aria-label={`Remove ${item.name}`}
            >
              &times;
            </button>
          </li>
        ))}
        {items.length === 0 && <li className="text-sm text-slate-400">No {title.toLowerCase()} added yet.</li>}
      </ul>
    </div>
  );
};
const InputList = memo(InputListComponent) as typeof InputListComponent;


// New component for managing teachers
const TeacherManagerComponent: React.FC<{
    teachers: Teacher[];
    subjects: Subject[];
    onAdd: (name: string, subjectIds: string[]) => void;
    onRemove: (id: string) => void;
}> = ({ teachers, subjects, onAdd, onRemove }) => {
    const [name, setName] = useState('');
    const [selectedSubjects, setSelectedSubjects] = useState<Set<string>>(new Set());

    const handleSubjectToggle = (subjectId: string) => {
        const newSelection = new Set(selectedSubjects);
        if (newSelection.has(subjectId)) {
            newSelection.delete(subjectId);
        } else {
            newSelection.add(subjectId);
        }
        setSelectedSubjects(newSelection);
    };

    const handleAdd = () => {
        if (name.trim() && selectedSubjects.size > 0) {
            onAdd(name.trim(), Array.from(selectedSubjects));
            setName('');
            setSelectedSubjects(new Set());
        }
    };

    const getSubjectNames = (subjectIds: string[]): string => {
        return subjectIds.map(id => subjects.find(s => s.id === id)?.name).filter(Boolean).join(', ');
    };

    return (
        <div>
            <h3 className="text-lg font-semibold text-slate-200 mb-2">Teachers</h3>
            <div className="p-3 border border-slate-700 rounded-lg bg-slate-800">
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Dr. Smith"
                    className="w-full p-2 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition mb-2 bg-slate-700 text-white placeholder-slate-400"
                />
                <p className="text-sm font-medium text-slate-300 mb-2">Assign Subjects:</p>
                <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto pr-2 mb-3">
                    {subjects.length > 0 ? subjects.map((subject) => (
                        <label key={subject.id} className="flex items-center space-x-2 text-sm cursor-pointer text-slate-300">
                            <input
                                type="checkbox"
                                checked={selectedSubjects.has(subject.id)}
                                onChange={() => handleSubjectToggle(subject.id)}
                                className="rounded text-indigo-600 focus:ring-indigo-500 bg-slate-700 border-slate-600"
                            />
                            <span>{subject.name}</span>
                        </label>
                    )) : <p className="text-xs text-slate-500 col-span-2">Please add subjects first.</p>}
                </div>
                 <Button onClick={handleAdd} disabled={!name.trim() || selectedSubjects.size === 0} fullWidth>
                    Add Teacher
                </Button>
            </div>
            <ul className="space-y-2 mt-3 max-h-48 overflow-y-auto pr-2">
                {teachers.map((teacher, index) => (
                    <li key={teacher.id} className="flex justify-between items-start bg-slate-700 p-2 rounded-md animate-item-enter"
                        style={{ animationDelay: `${index * 30}ms`, animationFillMode: 'backwards' }}>
                        <div>
                            <p className="text-slate-100 font-medium">{teacher.name}</p>
                            <p className="text-xs text-indigo-400 italic">{getSubjectNames(teacher.subjectIds)}</p>
                        </div>
                        <button
                            onClick={() => onRemove(teacher.id)}
                            className="text-slate-500 hover:text-red-500 font-bold text-xl transition-colors"
                            aria-label={`Remove ${teacher.name}`}
                        >
                            &times;
                        </button>
                    </li>
                ))}
                 {teachers.length === 0 && <li className="text-sm text-slate-400">No teachers added yet.</li>}
            </ul>
        </div>
    );
};
const TeacherManager = memo(TeacherManagerComponent);


interface InputSectionProps {
  teachers: Teacher[];
  subjects: Subject[];
  classrooms: Classroom[];
  groups: StudentGroup[];
  constraints: string;
  onAddTeacher: (name: string, subjectIds: string[]) => void;
  onRemoveTeacher: (id: string) => void;
  onAddSubject: (name: string) => void;
  onRemoveSubject: (id: string) => void;
  onAddClassroom: (name: string) => void;
  onRemoveClassroom: (id: string) => void;
  onAddGroup: (name: string) => void;
  onRemoveGroup: (id: string) => void;
  onSetConstraints: (text: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = (props) => {
    const { onGenerate, isLoading, constraints, onSetConstraints } = props;
  
    return (
      <Card>
        <div className="p-6">
            <h2 className="text-2xl font-bold text-slate-100 mb-6">Information</h2>
            <div className="space-y-6">
                <TeacherManager 
                    teachers={props.teachers}
                    subjects={props.subjects}
                    onAdd={props.onAddTeacher}
                    onRemove={props.onRemoveTeacher}
                />
                 <InputList 
                    items={props.subjects} 
                    onRemove={props.onRemoveSubject} 
                    title="Subjects" 
                    onAdd={props.onAddSubject}
                    placeholder="e.g., Mathematics"
                />
                 <InputList 
                    items={props.classrooms} 
                    onRemove={props.onRemoveClassroom} 
                    title="Classrooms" 
                    onAdd={props.onAddClassroom}
                    placeholder="e.g., Room 101"
                />
                 <InputList 
                    items={props.groups} 
                    onRemove={props.onRemoveGroup} 
                    title="Student Groups" 
                    onAdd={props.onAddGroup}
                    placeholder="e.g., Grade 9A"
                />
                <div>
                    <h3 className="text-lg font-semibold text-slate-200 mb-2">Constraints</h3>
                    <textarea
                        value={constraints}
                        onChange={(e) => onSetConstraints(e.target.value)}
                        placeholder="e.g., No science classes on Friday afternoon."
                        className="w-full p-2 border border-slate-600 rounded-md h-24 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-slate-700 text-white placeholder-slate-400"
                    />
                </div>
            </div>
            <div className="mt-8">
                <Button onClick={onGenerate} disabled={isLoading} fullWidth>
                    {isLoading ? 'Generating...' : 'Generate Timetable'}
                </Button>
            </div>
        </div>
      </Card>
    );
  };
  
  export default InputSection;