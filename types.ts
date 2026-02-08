
export type ShiftType = 'PAGI' | 'SIANG' | 'MALAM' | 'LIBUR';

export interface ShiftInfo {
  id: string;
  name: string;
  timeRange: string;
  breakWindow: string;
}

export interface TeamMember {
  id: string;
  name: string;
  fullName: string; // Nama Lengkap
  nik: string;      // Nomor Induk Karyawan
  dob: string;      // Date of Birth
  joinDate: string; // Tanggal Join
  photoUrl?: string; // Foto Profil
  username: string;
  password: string;
  position: string;
  role: 'ADMIN' | 'LEADER' | 'MEMBER' | 'BACKUP';
  offset: number;
  leaveQuota: number; // Jatah Cuti Tahunan (default biasanya 12)
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  timestamp: string;
  status: 'HADIR' | 'IZIN' | 'SAKIT' | 'ALPHA' | 'CUTI';
  note?: string;
  overtime?: number; // Jam lembur
}

export interface BreakAssignment {
  userId: string;
  date: string;
  startTime: string;
  endTime: string;
  backupId?: string;
}

export interface ShiftSubstitution {
  id: string;
  originalUserId: string;
  substituteUserId: string;
  date: string;
  reason: string;
}

export interface UserRole {
  type: 'ADMIN' | 'USER';
  memberId?: string;
}
