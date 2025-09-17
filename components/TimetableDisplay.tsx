import React, { useState, useEffect } from 'react';
import { Timetable, StudentGroup } from '../types';
import Card from './common/Card';
import Button from './common/Button';
import CelebrationPopup from './CelebrationPopup';

// Declare globals to inform TypeScript about the variables from the script tags
declare const XLSX: any;
declare const jspdf: any;

interface TimetableDisplayProps {
  timetable: Timetable | null;
  isLoading: boolean;
  error: string | null;
  groups: StudentGroup[];
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <svg className="animate-spin h-12 w-12 text-indigo-500 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <h3 className="text-xl font-semibold text-slate-200">Generating Timetable...</h3>
      <p className="text-slate-400 mt-2">The intelligent assistant is solving scheduling conflicts. This might take a moment.</p>
    </div>
);

const TimetableGrid: React.FC<{ timetable: Timetable; selectedGroup: string; }> = ({ timetable, selectedGroup }) => {
    const periods = Array.from({ length: 6 }, (_, i) => i + 1);

    if (!selectedGroup) {
        return <div className="text-slate-400 p-8 text-center">Please add a student group and generate a timetable.</div>;
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-700 border border-slate-700 rounded-lg">
                <thead className="bg-slate-800">
                    <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Period</th>
                        {timetable.map(day => (
                            <th key={day.day} className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">{day.day}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-[#1e293b] divide-y divide-slate-700">
                    {periods.map(period => (
                        <tr key={period} className="hover:bg-slate-700 transition-colors">
                            <td className="px-4 py-4 whitespace-nowrap font-medium text-slate-100">{period}</td>
                            {timetable.map(day => {
                                const slot = day.slots.find(s => s.period === period && s.group === selectedGroup);
                                return (
                                    <td key={`${day.day}-${period}`} className="px-4 py-4 whitespace-nowrap">
                                        {slot ? (
                                            <div className="text-sm">
                                                <p className="font-bold text-indigo-400">{slot.subject}</p>
                                                <p className="text-slate-300">{slot.teacher}</p>
                                                <p className="text-slate-400 italic text-xs">{slot.classroom}</p>
                                            </div>
                                        ) : (
                                            <div className="text-slate-500">-</div>
                                        )}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


const TimetableDisplay: React.FC<TimetableDisplayProps> = ({ timetable, isLoading, error, groups }) => {
  const [selectedGroup, setSelectedGroup] = useState<string>('');
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (groups && groups.length > 0) {
      const isSelectedGroupValid = groups.some(g => g.name === selectedGroup);
      if (!isSelectedGroupValid) {
        setSelectedGroup(groups[0].name);
      }
    } else {
      setSelectedGroup('');
    }
  }, [groups, selectedGroup]);

  useEffect(() => {
    if (timetable && !isLoading) {
      setShowCelebration(true);
    } else {
      setShowCelebration(false);
    }
  }, [timetable, isLoading]);

  const handleExport = (format: 'PDF' | 'Excel') => {
    if (!timetable || !selectedGroup || groups.length === 0) {
      alert("No timetable data available to export.");
      return;
    }

    const headers = ['Period', ...timetable.map(day => day.day)];
    const dataRows = Array.from({ length: 6 }, (_, i) => {
      const period = i + 1;
      const row: (string | number)[] = [period];
      timetable.forEach(day => {
        const slot = day.slots.find(s => s.period === period && s.group === selectedGroup);
        row.push(slot ? `${slot.subject}\n${slot.teacher}\n${slot.classroom}` : '');
      });
      return row;
    });

    if (format === 'PDF') {
      try {
        const { jsPDF } = jspdf;
        const doc = new jsPDF();
        
        doc.setFontSize(18);
        doc.text(`Timetable for ${selectedGroup}`, 14, 22);
        
        // The jspdf.plugin.autotable.js script attaches the autoTable method to the jsPDF instance.
        (doc as any).autoTable({
          head: [headers],
          body: dataRows,
          startY: 30,
          styles: { cellPadding: 2, fontSize: 8, overflow: 'linebreak' },
          headStyles: { fillColor: '#4f46e5', textColor: 255, fontStyle: 'bold' },
        });

        doc.save(`Timetable_${selectedGroup.replace(/ /g, '_')}.pdf`);
      } catch (e) {
        console.error("Error exporting to PDF:", e);
        alert("An error occurred while exporting to PDF. Please check the console for details.");
      }
    }

    if (format === 'Excel') {
      const worksheetData = [headers, ...dataRows];
      try {
        const ws = XLSX.utils.aoa_to_sheet(worksheetData);
        ws['!cols'] = [{ wch: 8 }, { wch: 25 }, { wch: 25 }, { wch: 25 }, { wch: 25 }, { wch: 25 }];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, selectedGroup);
        XLSX.writeFile(wb, `Timetable_${selectedGroup.replace(/ /g, '_')}.xlsx`);
      } catch (e) {
        console.error("Error exporting to Excel:", e);
        alert("An error occurred while exporting to Excel. Please check the console for details.");
      }
    }
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner />;
    }
    if (error) {
      return (
        <div className="p-8 text-center">
            <h3 className="text-xl font-semibold text-red-500">Generation Failed</h3>
            <p className="text-slate-400 mt-2">{error}</p>
        </div>
      );
    }
    if (!timetable) {
      return (
        <div className="p-8 text-center">
            <h3 className="text-xl font-semibold text-slate-200">Ready to Generate</h3>
            <p className="text-slate-400 mt-2">Configure your teachers, subjects, and constraints, then click "Generate Timetable" to see the schedule here.</p>
        </div>
      );
    }
    return <TimetableGrid timetable={timetable} selectedGroup={selectedGroup} />;
  };

  const shouldCenterContent = isLoading || !!error || !timetable;

  return (
    <Card>
        <CelebrationPopup show={showCelebration} />
        <div className="p-6">
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                <h2 className="text-2xl font-bold text-slate-100">Generated Timetable</h2>
                {timetable && !isLoading && (
                    <div className="flex gap-4 items-center flex-wrap">
                        {groups.length > 0 && selectedGroup && (
                             <div>
                                <label htmlFor="group-select" className="text-sm font-medium text-slate-300 mr-2">
                                    Viewing:
                                </label>
                                <select
                                    id="group-select"
                                    value={selectedGroup}
                                    onChange={(e) => setSelectedGroup(e.target.value)}
                                    className="p-2 border border-slate-600 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition bg-slate-700 text-white text-sm"
                                    aria-label="Select student group to view timetable"
                                >
                                    {groups.map(g => <option key={g.id} value={g.name}>{g.name}</option>)}
                                </select>
                            </div>
                        )}
                        <div className="flex gap-2">
                            <Button onClick={() => handleExport('PDF')} variant='secondary'>Export PDF</Button>
                            <Button onClick={() => handleExport('Excel')} variant='secondary'>Export Excel</Button>
                        </div>
                    </div>
                )}
            </div>
            <div className={`min-h-[300px] ${shouldCenterContent ? 'flex items-center justify-center' : ''}`}>
                {renderContent()}
            </div>
        </div>
    </Card>
  );
};

export default TimetableDisplay;