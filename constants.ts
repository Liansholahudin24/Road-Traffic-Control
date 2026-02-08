
import { TeamMember, ShiftInfo } from './types';

export const SHIFTS: Record<string, ShiftInfo> = {
  PAGI: {
    id: 'PAGI',
    name: 'Shift 1 (Pagi)',
    timeRange: '07:00 - 15:00',
    breakWindow: '09:00 - 14:00'
  },
  SIANG: {
    id: 'SIANG',
    name: 'Shift 2 (Siang)',
    timeRange: '15:00 - 23:00',
    breakWindow: '17:00 - 22:00'
  },
  MALAM: {
    id: 'MALAM',
    name: 'Shift 3 (Malam)',
    timeRange: '23:00 - 07:00',
    breakWindow: '01:00 - 06:00'
  },
  LIBUR: {
    id: 'LIBUR',
    name: 'Libur',
    timeRange: 'Off',
    breakWindow: 'None'
  }
};

export const PUBLIC_HOLIDAYS: Record<string, string> = {
  '2026-01-01': 'Tahun Baru 2026 Masehi',
  '2026-01-30': 'Hari Raya Idul Adha 1447 H',
  '2026-02-17': 'Isra Mi\'raj & Tahun Baru Imlek 2577',
  '2026-02-20': 'Hari Raya Nyepi (Tahun Baru Saka 1948)',
  '2026-03-21': 'Hari Raya Idul Fitri 1447 H',
  '2026-03-22': 'Cuti Bersama Idul Fitri 1447 H',
  '2026-04-03': 'Wafat Yesus Kristus',
  '2026-04-05': 'Hari Paskah',
  '2026-05-01': 'Hari Buruh Internasional',
  '2026-05-14': 'Kenaikan Yesus Kristus',
  '2026-05-22': 'Hari Raya Waisak 2570 BE',
  '2026-06-01': 'Hari Lahir Pancasila',
  '2026-08-17': 'Hari Kemerdekaan RI Ke-81',
};

export const TEAM_MEMBERS: TeamMember[] = [
  { 
    id: 'admin-0', 
    name: 'Administrator', 
    fullName: 'System Administrator',
    nik: 'ADMIN-001',
    dob: '1990-01-01',
    joinDate: '2023-01-01',
    username: 'admin', 
    password: 'password123', 
    position: 'System Admin', 
    role: 'ADMIN', 
    offset: 0,
    leaveQuota: 0
  },
  { 
    id: '1', 
    name: 'Lian Sholahudin', 
    fullName: 'Lian Sholahudin S.Kom',
    nik: 'RTC-26001',
    dob: '1995-05-12',
    joinDate: '2023-06-15',
    username: 'lian_sh', 
    password: 'lian_sh', 
    position: 'CC 9 - Jabalinus', 
    role: 'LEADER', 
    offset: 0,
    leaveQuota: 12
  },
  { 
    id: '2', 
    name: 'HomSyah SekarSari', 
    fullName: 'HomSyah SekarSari Putri',
    nik: 'RTC-26002',
    dob: '1998-02-20',
    joinDate: '2024-01-10',
    username: 'homsyah_ss', 
    password: 'homsyah_ss', 
    position: 'RTC 1 ALL IN PLUS MANGGIS', 
    role: 'MEMBER', 
    offset: 0,
    leaveQuota: 12
  },
  { 
    id: '3', 
    name: 'Calvin PraSetyo', 
    fullName: 'Calvin PraSetyo Utama',
    nik: 'RTC-26003',
    dob: '1997-11-05',
    joinDate: '2023-08-20',
    username: 'calvin_ps', 
    password: 'calvin_ps', 
    position: 'RTC 2 ALL IN PLUS MANGGIS', 
    role: 'MEMBER', 
    offset: 0,
    leaveQuota: 12
  },
  { 
    id: '4', 
    name: 'Nutfi Winarko', 
    fullName: 'Nutfi Winarko Pratama',
    nik: 'RTC-26004',
    dob: '1996-07-25',
    joinDate: '2023-09-01',
    username: 'nutfi_w', 
    password: 'nutfi_w', 
    position: 'RTC 1 ALL IN PLUS SANGGARAN', 
    role: 'MEMBER', 
    offset: 0,
    leaveQuota: 12
  },
  { 
    id: '5', 
    name: 'Moh Rizki', 
    fullName: 'Mohammad Rizki Alamsyah',
    nik: 'RTC-26005',
    dob: '1999-12-30',
    joinDate: '2024-02-15',
    username: 'rizki_m', 
    password: 'rizki_m', 
    position: 'RTC 1 REO (SCU)', 
    role: 'MEMBER', 
    offset: 0,
    leaveQuota: 12
  },
  { 
    id: '6', 
    name: 'SyamSudin USman Bunga', 
    fullName: 'Syamsudin Usman Bunga',
    nik: 'RTC-26006',
    dob: '1994-03-18',
    joinDate: '2023-05-10',
    username: 'syamsudin_ub', 
    password: 'syamsudin_ub', 
    position: 'RTC 1 AMPENAN (SCU)', 
    role: 'MEMBER', 
    offset: 0,
    leaveQuota: 12
  },
  { 
    id: '7', 
    name: 'Gadis Faradipa Putri', 
    fullName: 'Gadis Faradipa Putri Melati',
    nik: 'RTC-26007',
    dob: '2000-08-08',
    joinDate: '2024-03-01',
    username: 'gadis_fp', 
    password: 'gadis_fp', 
    position: 'RTC 3 JABALINUS MIX QI', 
    role: 'MEMBER', 
    offset: 0,
    leaveQuota: 12
  },
  { 
    id: '8', 
    name: 'Randy Wijaya', 
    fullName: 'Randy Wijaya Kusuma',
    nik: 'BCK-26008',
    dob: '1996-01-15',
    joinDate: '2024-01-20',
    username: 'randy_w', 
    password: 'randy_w', 
    position: 'BACKUP', 
    role: 'BACKUP', 
    offset: 0,
    leaveQuota: 12
  },
  { 
    id: '9', 
    name: 'Syakira Nur Ramadhan', 
    fullName: 'Syakira Nur Ramadhania',
    nik: 'BCK-26009',
    dob: '2001-10-10',
    joinDate: '2024-04-15',
    username: 'syakira_nr', 
    password: 'syakira_nr', 
    position: 'BACKUP', 
    role: 'BACKUP', 
    offset: 0,
    leaveQuota: 12
  },
];

export const ROTATION_CYCLE = ['PAGI', 'PAGI', 'SIANG', 'SIANG', 'MALAM', 'MALAM', 'LIBUR', 'LIBUR'];

export const REFERENCE_DATE = '2026-02-05';
