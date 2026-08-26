import { Module, Controller, Get, Post, Body, Param, Query } from '@nestjs/common';
import {
  MOCK_STUDENT,
  MOCK_SUBJECT_ATTENDANCE,
  MOCK_TIMETABLE,
  MOCK_ANNOUNCEMENTS,
  MOCK_EVENTS,
  MOCK_CERTIFICATE,
  MOCK_CLUBS,
  MOCK_PLACEMENTS,
  MOCK_STARTUPS,
  MOCK_ALUMNI,
  MOCK_ADMIN_ANALYTICS,
  MOCK_AUDIT_LOGS,
} from './mockData';

@Controller('api/v1')
export class ApiController {
  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      service: 'MET DIGITAL CAMPUS OPERATING SYSTEM API',
      version: '1.0.0-v1',
      timestamp: new Date().toISOString(),
      tenancy: 'MET Educational Trust (Scoped)',
    };
  }

  @Post('auth/login')
  login(@Body() body: any) {
    return {
      accessToken: 'met-jwt-access-token-mock-xyz99',
      refreshToken: 'met-jwt-refresh-token-mock-abc11',
      user: MOCK_STUDENT.user,
      studentProfile: MOCK_STUDENT,
    };
  }

  @Get('students/me')
  getStudentMe() {
    return { data: MOCK_STUDENT };
  }

  @Get('students/me/attendance')
  getAttendance() {
    return {
      data: MOCK_SUBJECT_ATTENDANCE,
      meta: { overallPercentage: MOCK_STUDENT.overallAttendance },
    };
  }

  @Get('timetable/today')
  getTodayTimetable() {
    return { data: MOCK_TIMETABLE };
  }

  @Get('announcements')
  getAnnouncements() {
    return { data: MOCK_ANNOUNCEMENTS };
  }

  @Get('events')
  getEvents() {
    return { data: MOCK_EVENTS };
  }

  @Get('events/:id')
  getEventById(@Param('id') id: string) {
    const event = MOCK_EVENTS.find((e) => e.id === id) || MOCK_EVENTS[0];
    return { data: event };
  }

  @Post('events/:id/register')
  registerEvent(@Param('id') id: string, @Body() body: any) {
    return {
      success: true,
      message: 'Successfully registered for event!',
      qrPassCode: `MET-EVT-PASS-${Math.floor(1000 + Math.random() * 9000)}`,
    };
  }

  @Get('certificates/verify/:certificateId')
  verifyCertificate(@Param('certificateId') certId: string) {
    return {
      isValid: true,
      data: MOCK_CERTIFICATE,
    };
  }

  @Get('clubs')
  getClubs() {
    return { data: MOCK_CLUBS };
  }

  @Get('placements')
  getPlacements() {
    return { data: MOCK_PLACEMENTS };
  }

  @Post('placements/:id/apply')
  applyPlacement(@Param('id') id: string, @Body() body: any) {
    return {
      success: true,
      message: 'Placement drive application submitted successfully!',
      status: 'APPLIED',
    };
  }

  @Get('startups')
  getStartups() {
    return { data: MOCK_STARTUPS };
  }

  @Get('alumni')
  getAlumni() {
    return { data: MOCK_ALUMNI };
  }

  @Get('admin/analytics')
  getAdminAnalytics() {
    return { data: MOCK_ADMIN_ANALYTICS };
  }

  @Get('admin/audit-logs')
  getAuditLogs() {
    return { data: MOCK_AUDIT_LOGS };
  }

  @Post('attendance/sessions/generate')
  generateAttendanceSession(@Body() body: any) {
    return {
      success: true,
      sessionId: `sess-${Date.now()}`,
      qrToken: `QR-MET-TOK-${Math.floor(100000 + Math.random() * 900000)}`,
      expiresInSeconds: 180,
    };
  }

  @Post('attendance/sessions/verify')
  verifyStudentCheckin(@Body() body: any) {
    return {
      success: true,
      status: 'PRESENT',
      message: 'Attendance verified successfully for Database Management Systems!',
      timestamp: new Date().toISOString(),
    };
  }
}

@Module({
  controllers: [ApiController],
})
export class AppModule {}
