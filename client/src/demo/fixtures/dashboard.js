/**
 * client/src/demo/fixtures/dashboard.js
 * Synthetic Dashboard BI Metrics & Telemetry
 */

import { DEMO_EMPLOYEES } from './employees.js';
import { DEMO_TODAY_ATTENDANCE_SUMMARY, DEMO_ATTENDANCE_LOGS } from './attendance.js';

export const DEMO_ADMIN_DASHBOARD = {
  metrics: {
    totalActiveEmployees: DEMO_EMPLOYEES.length,
    totalEmployees: DEMO_EMPLOYEES.length,
    activeEmployees: DEMO_EMPLOYEES.length,
    presentToday: DEMO_TODAY_ATTENDANCE_SUMMARY.present,
    lateToday: DEMO_TODAY_ATTENDANCE_SUMMARY.late,
    onLeaveToday: DEMO_TODAY_ATTENDANCE_SUMMARY.onLeave,
    absentToday: DEMO_TODAY_ATTENDANCE_SUMMARY.absent ?? 1,
    attendanceRate: DEMO_TODAY_ATTENDANCE_SUMMARY.attendancePercentage,
    workforcePresence: DEMO_TODAY_ATTENDANCE_SUMMARY.attendancePercentage ?? 93,
    onTimeArrival: 87,
    monthlyPayrollBudget: 3850000,
    openRequisitions: 3,
    activeCandidates: 6,
    pendingLeaveRequests: 2,
    pendingLeavesCount: 2,
    openTicketsCount: 1,
    genderRatio: {
      male: 8,
      female: 7,
      malePercentage: 53.3,
      femalePercentage: 46.7,
    },
  },
  todayAttendance: {
    ...DEMO_TODAY_ATTENDANCE_SUMMARY,
    stats: {
      present: DEMO_TODAY_ATTENDANCE_SUMMARY.present ?? 14,
      onTime: 13,
      late: DEMO_TODAY_ATTENDANCE_SUMMARY.late ?? 1,
      onLeave: DEMO_TODAY_ATTENDANCE_SUMMARY.onLeave ?? 1,
      absent: DEMO_TODAY_ATTENDANCE_SUMMARY.absent ?? 1,
    },
  },
  charts: {
    departmentHeadcounts: [
      { department: 'Engineering', count: 5, budget: 450000 },
      { department: 'Human Resources', count: 3, budget: 180000 },
      { department: 'Finance', count: 2, budget: 160000 },
      { department: 'Product & Design', count: 3, budget: 220000 },
      { department: 'Operations', count: 2, budget: 140000 },
    ],
    weeklyTrend: [
      { day: 'Mon', date: 'Mon', attendance: 14, present: 14, late: 0, leave: 1 },
      { day: 'Tue', date: 'Tue', attendance: 13, present: 13, late: 1, leave: 1 },
      { day: 'Wed', date: 'Wed', attendance: 15, present: 15, late: 0, leave: 0 },
      { day: 'Thu', date: 'Thu', attendance: 14, present: 14, late: 1, leave: 0 },
      { day: 'Fri', date: 'Fri', attendance: 13, present: 13, late: 1, leave: 2 },
      { day: 'Sat', date: 'Sat', attendance: 14, present: 14, late: 0, leave: 1 },
      { day: 'Today', date: 'Today', attendance: 14, present: 13, late: 1, leave: 1 },
    ],
    attendanceTrends: {
      '7d': [
        { date: 'Mon', day: 'Mon', attendance: 14 },
        { date: 'Tue', day: 'Tue', attendance: 13 },
        { date: 'Wed', day: 'Wed', attendance: 15 },
        { date: 'Thu', day: 'Thu', attendance: 14 },
        { date: 'Fri', day: 'Fri', attendance: 13 },
        { date: 'Sat', day: 'Sat', attendance: 14 },
        { date: 'Today', day: 'Today', attendance: 14 },
      ],
      '30d': [
        { date: 'Wk 1', day: 'Wk 1', attendance: 68 },
        { date: 'Wk 2', day: 'Wk 2', attendance: 71 },
        { date: 'Wk 3', day: 'Wk 3', attendance: 69 },
        { date: 'Wk 4', day: 'Wk 4', attendance: 73 },
      ],
    },
    departmentAttendance: [
      { shortName: 'Eng', department: 'Engineering', onTime: 5, late: 0 },
      { shortName: 'HR', department: 'HR', onTime: 3, late: 0 },
      { shortName: 'Fin', department: 'Finance', onTime: 2, late: 0 },
      { shortName: 'Prod', department: 'Product', onTime: 2, late: 1 },
      { shortName: 'Ops', department: 'Operations', onTime: 2, late: 0 },
    ],
    departmentAttendanceTimeframes: {
      today: [
        { shortName: 'Eng', department: 'Engineering', onTime: 5, late: 0 },
        { shortName: 'HR', department: 'HR', onTime: 3, late: 0 },
        { shortName: 'Fin', department: 'Finance', onTime: 2, late: 0 },
        { shortName: 'Prod', department: 'Product', onTime: 2, late: 1 },
        { shortName: 'Ops', department: 'Operations', onTime: 2, late: 0 },
      ],
      '7d': [
        { shortName: 'Eng', department: 'Engineering', onTime: 24, late: 1 },
        { shortName: 'HR', department: 'HR', onTime: 15, late: 0 },
        { shortName: 'Fin', department: 'Finance', onTime: 10, late: 0 },
        { shortName: 'Prod', department: 'Product', onTime: 13, late: 2 },
        { shortName: 'Ops', department: 'Operations', onTime: 10, late: 0 },
      ],
      '30d': [
        { shortName: 'Eng', department: 'Engineering', onTime: 98, late: 4 },
        { shortName: 'HR', department: 'HR', onTime: 62, late: 1 },
        { shortName: 'Fin', department: 'Finance', onTime: 42, late: 1 },
        { shortName: 'Prod', department: 'Product', onTime: 55, late: 5 },
        { shortName: 'Ops', department: 'Operations', onTime: 40, late: 2 },
      ],
    },
    departmentPerformance: [
      { subject: 'Engineering', department: 'Engineering', scoreA: 94, scoreB: 90, score: 94, fullMark: 100 },
      { subject: 'HR', department: 'HR', scoreA: 96, scoreB: 92, score: 96, fullMark: 100 },
      { subject: 'Finance', department: 'Finance', scoreA: 92, scoreB: 88, score: 92, fullMark: 100 },
      { subject: 'Product', department: 'Product', scoreA: 89, scoreB: 85, score: 89, fullMark: 100 },
      { subject: 'Operations', department: 'Operations', scoreA: 91, scoreB: 87, score: 91, fullMark: 100 },
    ],
    attendanceTrend: [
      { date: 'Oct 28', present: 14, late: 0, leave: 1 },
      { date: 'Oct 29', present: 13, late: 1, leave: 1 },
      { date: 'Oct 30', present: 15, late: 0, leave: 0 },
      { date: 'Oct 31', present: 14, late: 1, leave: 0 },
      { date: 'Nov 01', present: 13, late: 1, leave: 2 },
      { date: 'Nov 02', present: 14, late: 0, leave: 1 },
      { date: 'Today', present: 13, late: 1, leave: 2 },
    ],
    payrollTrend: [
      { month: 'Jun', total: 3620000 },
      { month: 'Jul', total: 3680000 },
      { month: 'Aug', total: 3740000 },
      { month: 'Sep', total: 3810000 },
      { month: 'Oct', total: 3850000 },
    ],
  },
  recentLogs: DEMO_ATTENDANCE_LOGS.slice(0, 10),
};

export const DEMO_EMPLOYEE_DASHBOARD = {
  user: DEMO_EMPLOYEES[1], // Gabriel Ross
  todayClockStatus: {
    isClockedIn: true,
    clockInTime: `${new Date().toISOString().split('T')[0]}T08:58:00.000Z`,
    status: 'PRESENT',
    workHoursToday: 6.5,
    expectedHours: 8.5,
  },
  monthlyAttendance: {
    month: 'November 2026',
    presentDays: 20,
    lateDays: 1,
    leaveDays: 2,
    totalWorkingDays: 22,
    punctualityRate: 95.2,
  },
  leavesSummary: {
    annualRemaining: 16,
    casualRemaining: 10,
    sickRemaining: 10,
    totalRemaining: 36,
    pendingRequests: 0,
  },
  latestPayslip: {
    month: 'October',
    year: 2026,
    netSalary: 273500,
    status: 'PAID',
    disbursedDate: '2026-10-31',
  },
};
