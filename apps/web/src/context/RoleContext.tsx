'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserRole } from '@met/types';

export interface SyllabusTopic {
  id: string;
  week: number;
  subject: string;
  topic: string;
  isCompleted: boolean;
}

export interface RosterStudent {
  id: string;
  rollNo: string;
  name: string;
  isPresent: boolean;
}

export interface ChatMessage {
  id: string;
  senderName: string;
  senderRole: string;
  timestamp: string;
  text: string;
  attachment?: {
    fileName: string;
    fileType: 'pdf' | 'pptx' | 'doc' | 'jpg' | 'mp4' | 'mp3';
    fileUrl: string;
  };
}

export interface AssignmentComment {
  id: string;
  authorName: string;
  timestamp: string;
  text: string;
}

export interface AssignmentSubmission {
  id: string;
  studentName: string;
  submittedAt: string;
  fileName: string;
  submissionText: string;
  status: 'SUBMITTED' | 'GRADED';
}

export interface ClassroomAssignment {
  id: string;
  subject: string;
  title: string;
  dueDate: string;
  maxMarks: number;
  instructions: string;
  facultyName: string;
  submissions: AssignmentSubmission[];
  comments: AssignmentComment[];
}

interface RoleContextType {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  isAuthenticated: boolean;
  userUsername: string;
  login: (u: string, p: string) => { success: boolean; role: UserRole };
  logout: () => void;
  isRoleModalOpen: boolean;
  setIsRoleModalOpen: (open: boolean) => void;
  isQrModalOpen: boolean;
  setIsQrModalOpen: (open: boolean) => void;
  qrModalMode: 'SCANNER' | 'GENERATOR';
  setQrModalMode: (mode: 'SCANNER' | 'GENERATOR') => void;

  // Live Syllabus Tracker
  syllabusTopics: SyllabusTopic[];
  toggleSyllabusTopic: (id: string) => void;

  // Live Roster Attendance
  studentRoster: RosterStudent[];
  toggleRosterStudent: (id: string) => void;
  submitFacultyAttendance: () => void;
  liveStudentAttendance: number;

  // Department Chat
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string, attachment?: ChatMessage['attachment']) => void;

  // Google Classroom Assignments
  assignments: ClassroomAssignment[];
  createAssignment: (assn: Omit<ClassroomAssignment, 'id' | 'submissions' | 'comments'>) => void;
  submitAssignment: (assignmentId: string, submissionText: string, fileName: string) => void;
  addAssignmentComment: (assignmentId: string, text: string) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.STUDENT);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
  const [userUsername, setUserUsername] = useState<string>('student');
  const [isRoleModalOpen, setIsRoleModalOpen] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [qrModalMode, setQrModalMode] = useState<'SCANNER' | 'GENERATOR'>('SCANNER');

  // Syllabus Tracker Initial Data
  const [syllabusTopics, setSyllabusTopics] = useState<SyllabusTopic[]>([
    { id: 't1', week: 1, subject: 'Database Systems (CS501)', topic: 'ER Diagram & Relational Schema Design', isCompleted: true },
    { id: 't2', week: 2, subject: 'Database Systems (CS501)', topic: 'Relational Algebra & Tuple Calculus', isCompleted: true },
    { id: 't3', week: 3, subject: 'Database Systems (CS501)', topic: 'SQL DDL, DML, Joins & Subqueries', isCompleted: true },
    { id: 't4', week: 4, subject: 'Database Systems (CS501)', topic: 'Normal Forms (1NF, 2NF, 3NF, BCNF)', isCompleted: false },
    { id: 't5', week: 5, subject: 'Database Systems (CS501)', topic: 'PL/SQL Triggers, Procedures & Functions', isCompleted: false },
    { id: 't6', week: 6, subject: 'Database Systems (CS501)', topic: 'Transaction Management & ACID Properties', isCompleted: false },
  ]);

  // Student Roster Initial Data
  const [studentRoster, setStudentRoster] = useState<RosterStudent[]>([
    { id: 's1', rollNo: 'CS084', name: 'Rohan Patil (You)', isPresent: true },
    { id: 's2', rollNo: 'CS085', name: 'Ananya Sharma', isPresent: true },
    { id: 's3', rollNo: 'CS086', name: 'Aditya Verma', isPresent: true },
    { id: 's4', rollNo: 'CS087', name: 'Priya Nair', isPresent: false },
    { id: 's5', rollNo: 'CS088', name: 'Siddharth Mehta', isPresent: true },
    { id: 's6', rollNo: 'CS089', name: 'Neha Deshmukh', isPresent: true },
  ]);

  const [liveStudentAttendance, setLiveStudentAttendance] = useState<number>(88.5);

  // Department Chat Messages Initial Data
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      senderName: 'Dr. Archana Sharma (HOD)',
      senderRole: 'FACULTY',
      timestamp: 'Yesterday 04:30 PM',
      text: 'Good evening students! Tomorrow morning Database Practical Exam will begin promptly at 09:15 AM in Lab 402.',
      attachment: {
        fileName: 'DBMS_Lab_Manual_Sem5.pdf',
        fileType: 'pdf',
        fileUrl: '#',
      },
    },
    {
      id: 'm2',
      senderName: 'Prof. Rajesh Kulkarni',
      senderRole: 'FACULTY',
      timestamp: 'Today 08:10 AM',
      text: 'Please review Unit 3 Normalization slides before coming to class today.',
      attachment: {
        fileName: 'Unit3_Normalization_Lecture.pptx',
        fileType: 'pptx',
        fileUrl: '#',
      },
    },
  ]);

  // Google Classroom Assignments Initial Data
  const [assignments, setAssignments] = useState<ClassroomAssignment[]>([
    {
      id: 'assn-1',
      subject: 'Database Systems (CS501)',
      title: 'Assignment 1: Complex SQL Queries & Trigger Implementation',
      dueDate: 'Aug 30, 2026 • 11:59 PM',
      maxMarks: 50,
      instructions: 'Write SQL queries for hospital management schema and implement an ON UPDATE trigger for patient record logs.',
      facultyName: 'Dr. Archana Sharma',
      submissions: [
        {
          id: 'sub-1',
          studentName: 'Rohan Patil',
          submittedAt: 'Aug 25, 2026 • 07:45 PM',
          fileName: 'RohanPatil_CS084_DBMS_Assignment1.sql',
          submissionText: 'Completed all 10 SQL queries and attached the tested PL/SQL trigger code script.',
          status: 'SUBMITTED',
        },
      ],
      comments: [
        {
          id: 'c-1',
          authorName: 'Rohan Patil',
          timestamp: 'Yesterday 08:00 PM',
          text: 'Maam, should we include execution plan screenshots in the PDF?',
        },
        {
          id: 'c-2',
          authorName: 'Dr. Archana Sharma',
          timestamp: 'Today 08:30 AM',
          text: 'Yes Rohan, please include query execution output screenshots.',
        },
      ],
    },
  ]);

  const toggleSyllabusTopic = (id: string) => {
    setSyllabusTopics((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
    );
  };

  const toggleRosterStudent = (id: string) => {
    setStudentRoster((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isPresent: !s.isPresent } : s))
    );
  };

  const submitFacultyAttendance = () => {
    const presentCount = studentRoster.filter((s) => s.isPresent).length;
    const pct = Math.round((presentCount / studentRoster.length) * 100);
    setLiveStudentAttendance((prev) => Math.round((prev + pct) / 2));
  };

  const sendChatMessage = (text: string, attachment?: ChatMessage['attachment']) => {
    const isFaculty = currentRole === UserRole.FACULTY || currentRole === UserRole.DEPT_ADMIN;
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      senderName: isFaculty ? 'Dr. Archana Sharma (HOD)' : 'Rohan Patil (Student)',
      senderRole: currentRole,
      timestamp: 'Just now',
      text,
      attachment,
    };
    setChatMessages((prev) => [...prev, newMessage]);
  };

  const createAssignment = (assn: Omit<ClassroomAssignment, 'id' | 'submissions' | 'comments'>) => {
    const newAssn: ClassroomAssignment = {
      ...assn,
      id: `assn-${Date.now()}`,
      submissions: [],
      comments: [],
    };
    setAssignments((prev) => [newAssn, ...prev]);
  };

  const submitAssignment = (assignmentId: string, submissionText: string, fileName: string) => {
    setAssignments((prev) =>
      prev.map((a) => {
        if (a.id === assignmentId) {
          const newSub: AssignmentSubmission = {
            id: `sub-${Date.now()}`,
            studentName: 'Rohan Patil',
            submittedAt: 'Just now',
            fileName,
            submissionText,
            status: 'SUBMITTED',
          };
          return { ...a, submissions: [...a.submissions, newSub] };
        }
        return a;
      })
    );
  };

  const addAssignmentComment = (assignmentId: string, text: string) => {
    setAssignments((prev) =>
      prev.map((a) => {
        if (a.id === assignmentId) {
          const isFaculty = currentRole === UserRole.FACULTY || currentRole === UserRole.DEPT_ADMIN;
          const newComment: AssignmentComment = {
            id: `c-${Date.now()}`,
            authorName: isFaculty ? 'Dr. Archana Sharma (HOD)' : 'Rohan Patil',
            timestamp: 'Just now',
            text,
          };
          return { ...a, comments: [...a.comments, newComment] };
        }
        return a;
      })
    );
  };

  const login = (u: string, p: string) => {
    const cleanUser = u.trim().toLowerCase();
    setUserUsername(cleanUser);
    setIsAuthenticated(true);

    if (cleanUser === 'admin') {
      setCurrentRole(UserRole.SUPER_ADMIN);
      return { success: true, role: UserRole.SUPER_ADMIN };
    } else if (cleanUser === 'faculty') {
      setCurrentRole(UserRole.FACULTY);
      return { success: true, role: UserRole.FACULTY };
    } else {
      setCurrentRole(UserRole.STUDENT);
      return { success: true, role: UserRole.STUDENT };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <RoleContext.Provider
      value={{
        currentRole,
        setRole: setCurrentRole,
        isAuthenticated,
        userUsername,
        login,
        logout,
        isRoleModalOpen,
        setIsRoleModalOpen,
        isQrModalOpen,
        setIsQrModalOpen,
        qrModalMode,
        setQrModalMode,
        syllabusTopics,
        toggleSyllabusTopic,
        studentRoster,
        toggleRosterStudent,
        submitFacultyAttendance,
        liveStudentAttendance,
        chatMessages,
        sendChatMessage,
        assignments,
        createAssignment,
        submitAssignment,
        addAssignmentComment,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}
