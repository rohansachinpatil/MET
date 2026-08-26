export enum UserRole {
  STUDENT = 'STUDENT',
  FACULTY = 'FACULTY',
  DEPT_ADMIN = 'DEPT_ADMIN',
  COLLEGE_ADMIN = 'COLLEGE_ADMIN',
  CLUB_ADMIN = 'CLUB_ADMIN',
  EVENT_ORGANIZER = 'EVENT_ORGANIZER',
  PLACEMENT_ADMIN = 'PLACEMENT_ADMIN',
  ALUMNI = 'ALUMNI',
  SUPER_ADMIN = 'SUPER_ADMIN',
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  EXCUSED = 'EXCUSED',
}

export enum EventCategory {
  COMPETITION = 'COMPETITION',
  WORKSHOP = 'WORKSHOP',
  SEMINAR = 'SEMINAR',
  CONFERENCE = 'CONFERENCE',
  CULTURAL = 'CULTURAL',
  SPORTS = 'SPORTS',
  CLUB = 'CLUB',
  ENTREPRENEURSHIP = 'ENTREPRENEURSHIP',
  TECHNICAL = 'TECHNICAL',
  PLACEMENT = 'PLACEMENT',
  ALUMNI = 'ALUMNI',
}

export enum CertificateType {
  PARTICIPATION = 'PARTICIPATION',
  WINNER = 'WINNER',
  RUNNER_UP = 'RUNNER_UP',
  VOLUNTEER = 'VOLUNTEER',
  ORGANIZER = 'ORGANIZER',
  SPEAKER = 'SPEAKER',
  WORKSHOP = 'WORKSHOP',
  INTERNSHIP = 'INTERNSHIP',
}

export enum PlacementStatus {
  ELIGIBLE = 'ELIGIBLE',
  APPLIED = 'APPLIED',
  SHORTLISTED = 'SHORTLISTED',
  INTERVIEWING = 'INTERVIEWING',
  SELECTED = 'SELECTED',
  REJECTED = 'REJECTED',
}

export interface User {
  id: string;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  role: UserRole;
  institutionId: string;
  campusId?: string;
  departmentId?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Institution {
  id: string;
  name: string;
  code: string;
  logoUrl?: string;
  website?: string;
}

export interface Campus {
  id: string;
  institutionId: string;
  name: string;
  code: string;
  location: string;
}

export interface Department {
  id: string;
  institutionId: string;
  campusId: string;
  name: string;
  code: string; // e.g. COMP, MECH, MBA, PHARM
  hodName?: string;
}

export interface Program {
  id: string;
  departmentId: string;
  name: string; // e.g. B.Tech Computer Engineering
  code: string;
  level: 'UG' | 'PG' | 'DIPLOMA' | 'HIGHER_SECONDARY';
  durationYears: number;
  affiliation?: 'SPPU' | 'DBATU' | 'MET_AUTONOMOUS';
}

export interface StudentProfile {
  id: string;
  userId: string;
  user: User;
  studentId: string; // e.g. MET-2024-COMP-084
  program: Program;
  academicYear: string; // e.g. 2026-27
  semester: number; // e.g. 5
  division: string; // e.g. A
  batch?: string; // e.g. A1
  cgpa: number;
  overallAttendance: number; // e.g. 88.5
  activeBacklogs: number;
}

export interface FacultyProfile {
  id: string;
  userId: string;
  user: User;
  facultyId: string; // e.g. MET-FAC-102
  designation: string; // e.g. Associate Professor
  specialization: string;
  department: Department;
}

export interface Subject {
  id: string;
  code: string; // e.g. CS501
  name: string; // e.g. Database Management Systems
  credits: number;
  semester: number;
  departmentId: string;
  facultyName: string;
  syllabusUrl?: string;
}

export interface TimetableSlot {
  id: string;
  dayOfWeek: 'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY';
  startTime: string; // e.g. 09:15
  endTime: string; // e.g. 10:15
  subject: Subject;
  facultyName: string;
  room: string;
  type: 'LECTURE' | 'LAB' | 'TUTORIAL';
  division: string;
  batch?: string;
}

export interface SubjectAttendance {
  subjectId: string;
  subjectCode: string;
  subjectName: string;
  facultyName: string;
  totalLectures: number;
  attendedLectures: number;
  percentage: number;
  isWarning: boolean;
}

export interface AttendanceSession {
  id: string;
  subjectId: string;
  subjectName: string;
  facultyId: string;
  facultyName: string;
  date: string;
  startTime: string;
  endTime: string;
  room: string;
  division: string;
  qrCodeToken: string;
  expiresAt: string;
  totalPresent: number;
  totalStudents: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'ACADEMIC' | 'EVENT' | 'EXAM' | 'PLACEMENT' | 'EMERGENCY' | 'GENERAL';
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  authorName: string;
  authorRole: string;
  targetScope: string; // e.g. "B.Tech Computer Engineering - Sem 5"
  createdAt: string;
  expiryDate?: string;
  attachments?: string[];
  isRead?: boolean;
}

export interface CampusEvent {
  id: string;
  title: string;
  description: string;
  category: EventCategory;
  organizerName: string; // e.g. MET E-Cell, Computer Dept
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  capacity: number;
  registeredCount: number;
  registrationDeadline: string;
  bannerUrl: string;
  tags: string[];
  isRegistered?: boolean;
  qrPassCode?: string;
}

export interface DigitalCertificate {
  id: string;
  certificateId: string; // e.g. MET-CERT-2026-8841
  recipientName: string;
  recipientEmail: string;
  recipientRole: string;
  eventName: string;
  category: CertificateType;
  issueDate: string;
  issuerName: string;
  issuerTitle: string;
  signatureHash: string;
  verificationUrl: string;
}

export interface Club {
  id: string;
  name: string;
  code: string;
  category: string;
  description: string;
  logoUrl: string;
  coverUrl: string;
  facultyCoordinator: string;
  studentLead: string;
  memberCount: number;
  upcomingEventsCount: number;
  isMember?: boolean;
}

export interface PlacementDrive {
  id: string;
  companyName: string;
  companyLogo: string;
  role: string;
  packageLpa: string; // e.g. "12.5 LPA"
  location: string;
  minCgpa: number;
  eligibleBranches: string[];
  maxBacklogsAllowed: number;
  deadline: string;
  interviewDates: string;
  appliedCount: number;
  status: PlacementStatus;
  jobDescription: string;
}

export interface StartupItem {
  id: string;
  name: string;
  tagline: string;
  founders: string[];
  department: string;
  stage: 'IDEATION' | 'PROTOTYPE' | 'INCUBATED' | 'FUNDED' | 'SCALING';
  incubatedAt: string;
  description: string;
  logoUrl: string;
  website?: string;
}

export interface AlumniProfile {
  id: string;
  name: string;
  graduationYear: number;
  program: string;
  currentCompany: string;
  jobTitle: string;
  location: string;
  avatarUrl: string;
  linkedinUrl?: string;
  isAvailableForMentorship: boolean;
}

export interface AdminAnalytics {
  totalStudents: number;
  activeFaculty: number;
  departmentsCount: number;
  averageAttendancePct: number;
  activeEventsCount: number;
  totalEventRegistrations: number;
  activeClubsCount: number;
  placementsCount: number;
  totalOffers: number;
  attendanceTrends: { month: string; percentage: number }[];
  departmentDistribution: { name: string; students: number }[];
  placementStats: { year: string; averagePackage: number; highestPackage: number }[];
}

export interface AuditLogItem {
  id: string;
  actorName: string;
  actorRole: string;
  action: string;
  entity: string;
  entityId: string;
  timestamp: string;
  ipAddress: string;
}
