import { GoogleGenAI, Type } from "@google/genai";
import { TimetableState } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
      timetable: {
        type: Type.ARRAY,
        description: "The generated timetable for 5 days.",
        items: {
          type: Type.OBJECT,
          properties: {
            day: { type: Type.STRING, description: "Day of the week (e.g., Monday)." },
            slots: {
              type: Type.ARRAY,
              description: "Schedule slots for the day.",
              items: {
                type: Type.OBJECT,
                properties: {
                  period: { type: Type.INTEGER, description: "The period number, starting from 1." },
                  group: { type: Type.STRING, description: "The student group name." },
                  subject: { type: Type.STRING, description: "The subject being taught." },
                  teacher: { type: Type.STRING, description: "The teacher for the slot." },
                  classroom: { type: Type.STRING, description: "The classroom for the slot." },
                },
                required: ["period", "group", "subject", "teacher", "classroom"]
              }
            }
          },
          required: ["day", "slots"]
        }
      }
    },
    required: ["timetable"]
  };

export const generateTimetable = async (state: TimetableState): Promise<string> => {
  const { teachers, subjects, classrooms, groups, constraints } = state;

  const teacherSubjectMap = teachers.map(teacher => {
    const subjectNames = teacher.subjectIds
      .map(id => subjects.find(s => s.id === id)?.name)
      .filter(Boolean) // Filter out any undefined if an id is stale
      .join(', ');
    return `- ${teacher.name} can teach: ${subjectNames}.`;
  }).join('\n');

  const prompt = `
    You are an intelligent timetable scheduling algorithm for a school.
    Your task is to create an optimized, clash-free timetable for a 5-day week (Monday to Friday) with 6 periods per day.

    Here are the available resources:
    - Teachers and the subjects they can teach:
    ${teacherSubjectMap}
    - Subjects: ${subjects.map(s => s.name).join(', ')}
    - Classrooms: ${classrooms.map(c => c.name).join(', ')}
    - Student Groups: ${groups.map(g => g.name).join(', ')}

    You must adhere to the following rules and constraints:
    1.  A teacher can only teach subjects they are assigned to. This is a strict rule.
    2.  A teacher can only teach one class at a time.
    3.  A classroom can only host one class at a time.
    4.  A student group can only attend one class at a time.
    5.  Distribute subjects evenly throughout the week for each group.
    6.  Ensure every student group has a schedule for all 6 periods of all 5 days.
    7.  Specific user-defined constraints: "${constraints}"

    Generate a complete timetable. The output must be a JSON object that strictly follows the provided schema.
  `;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.5,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating timetable:", error);
    throw new Error("Failed to generate timetable from Gemini API.");
  }
};
