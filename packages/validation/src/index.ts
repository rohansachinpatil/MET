import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid MET email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['STUDENT', 'FACULTY', 'DEPT_ADMIN', 'COLLEGE_ADMIN', 'CLUB_ADMIN', 'EVENT_ORGANIZER', 'PLACEMENT_ADMIN', 'ALUMNI', 'SUPER_ADMIN']).optional(),
});

export const otpLoginSchema = z.object({
  phone: z.string().min(10, 'Enter valid 10-digit mobile number'),
  otp: z.string().length(6, 'OTP must be 6 digits').optional(),
});

export const qrAttendanceVerifySchema = z.object({
  sessionId: z.string().min(1, 'Session ID is required'),
  token: z.string().min(1, 'QR Verification Token is required'),
  studentId: z.string().min(1, 'Student ID is required'),
  lat: z.number().optional(),
  lng: z.number().optional(),
});

export const eventRegistrationSchema = z.object({
  eventId: z.string().min(1, 'Event ID required'),
  studentId: z.string().min(1, 'Student ID required'),
  teamName: z.string().optional(),
  membersCount: z.number().min(1).default(1),
  specialRequests: z.string().optional(),
});

export const placementApplicationSchema = z.object({
  driveId: z.string().min(1, 'Drive ID required'),
  studentId: z.string().min(1, 'Student ID required'),
  resumeUrl: z.string().url('Invalid resume URL'),
  agreeEligibilityTerms: z.literal(true, {
    errorMap: () => ({ message: 'You must confirm eligibility rules' }),
  }),
});

export const announcementCreateSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  content: z.string().min(10, 'Content must be at least 10 characters'),
  category: z.enum(['ACADEMIC', 'EVENT', 'EXAM', 'PLACEMENT', 'EMERGENCY', 'GENERAL']),
  priority: z.enum(['HIGH', 'MEDIUM', 'LOW']),
  targetScope: z.string().min(1, 'Select target audience'),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type QrAttendanceVerifyInput = z.infer<typeof qrAttendanceVerifySchema>;
export type EventRegistrationInput = z.infer<typeof eventRegistrationSchema>;
export type PlacementApplicationInput = z.infer<typeof placementApplicationSchema>;
export type AnnouncementCreateInput = z.infer<typeof announcementCreateSchema>;
