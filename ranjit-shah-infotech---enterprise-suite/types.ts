
export enum ApplicationStatus {
  PENDING = 'Pending',
  REVIEWED = 'Reviewed',
  APPROVED = 'Approved',
  OFFERED = 'Offered',
  REJECTED = 'Rejected',
  COMPLETED = 'Completed'
}

export enum UserRole {
  ADMIN = 'Admin',
  HR = 'HR',
  MANAGER = 'Manager'
}

export interface Candidate {
  id: string;
  name: string;
  email: string;
  position: string;
  status: ApplicationStatus;
  appliedDate: string;
  notes: string;
  college?: string;
  resumeUrl?: string;
}

export interface Certificate {
  id: string;
  candidateId: string;
  candidateName: string;
  position: string;
  issueDate: string;
  verifyCode: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}
