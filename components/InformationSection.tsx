import React from 'react';
import { Teacher, Subject, Classroom, StudentGroup } from '../types';
import Card from './common/Card';
import Button from './common/Button';

interface InformationSectionProps {
  teachers: Teacher[];
  subjects: Subject[];
  classrooms: Classroom[];
  groups: StudentGroup[];
  constraints: string;
  onGenerate: () => void;
  isLoading: boolean;
}

const InfoItem: React.FC<{ label: string; value: string | number }> = ({ label, value }) => (
    <div className="flex justify-between items-center py-2 px-3 bg-slate-100 rounded-md">
        <p className="text-slate-600 font-medium">{label}</p>
        <p className="text-slate-800 font-bold text-lg">{value}</p>
    </div>
);

const InformationSection: React.FC<InformationSectionProps> = ({
    teachers,
    subjects,
    classrooms,
    groups,
    constraints,
    onGenerate,
    isLoading,
}) => {
  return (
    <Card>
      <div className="p-6">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Informations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <h3 className="text-lg font-semibold text-slate-700 mb-3">Summary</h3>
                <div className="space-y-2">
                    <InfoItem label="Teachers" value={teachers.length} />
                    <InfoItem label="Subjects" value={subjects.length} />
                    <InfoItem label="Classrooms" value={classrooms.length} />
                    <InfoItem label="Student Groups" value={groups.length} />
                </div>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-slate-700 mb-3">Constraints</h3>
                <div className="p-3 border border-slate-200 rounded-md bg-slate-50 h-full">
                    <p className="text-slate-700 text-sm whitespace-pre-wrap">{constraints}</p>
                </div>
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

export default InformationSection;