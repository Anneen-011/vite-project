import React, { useState } from 'react';

type Subject = {
  name: string;
  grade: string;
};

// แปลงเกรดเป็นคะแนน
const gradeToPoint: Record<string, number> = {
  'A': 4.0,
  'B+': 3.5,
  'B': 3.0,
  'C+': 2.5,
  'C': 2.0,
  'D+': 1.5,
  'D': 1.0,
  'F': 0.0,
  'W': -1 // ไม่คิดคะแนนใน GPA
};

const SubjectsGPA: React.FC = () => {
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('A');
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [gpa, setGPA] = useState<number | null>(null);

  const addSubject = () => {
    if (name.trim() === '') return;
    setSubjects([...subjects, { name, grade }]);
    setName('');
    setGrade('A');
    setGPA(null);
  };

  const removeSubject = (index: number) => {
    const updated = subjects.filter((_, i) => i !== index);
    setSubjects(updated);
    setGPA(null);
  };

  const calculateGPA = () => {
    const valid = subjects.filter(s => s.grade !== 'W');
    if (valid.length === 0) {
      setGPA(0);
      return;
    }
    const total = valid.reduce((sum, s) => sum + gradeToPoint[s.grade], 0);
    const avg = total / valid.length;
    setGPA(parseFloat(avg.toFixed(2)));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>จัดการรายวิชา</h2>

      <input
        type="text"
        placeholder="ชื่อวิชา"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select value={grade} onChange={(e) => setGrade(e.target.value)}>
        {Object.keys(gradeToPoint).map((g) => (
          <option key={g} value={g}>{g}</option>
        ))}
      </select>

      <button onClick={addSubject}>เพิ่มรายวิชา</button>

      <h3>รายวิชาที่เพิ่ม:</h3>
      <ul>
        {subjects.map((subj, index) => (
          <li key={index}>
            <span style={{ color: subj.grade === 'F' ? 'red' : 'black' }}>
              {subj.name} - {subj.grade}
            </span>
            <button onClick={() => removeSubject(index)} style={{ marginLeft: 10 }}>
              ลบ
            </button>
          </li>
        ))}
      </ul>

      <button onClick={calculateGPA}>คำนวณ GPA</button>

      {gpa !== null && (
        <h3 style={{ marginTop: 10 }}>GPA: {gpa}</h3>
      )}
    </div>
  );
};

export default SubjectsGPA;
