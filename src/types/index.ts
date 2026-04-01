export type ProjectType =
  | 'awareness_campaign'
  | 'social_content'
  | 'video'
  | 'motion_graphics'
  | 'product_launch'
  | 'brand_identity'
  | 'event'
  | 'annual_report';

export type BriefStatus = 'draft' | 'submitted' | 'reviewing' | 'approved' | 'needs_clarification';
export type ProjectStatus = 'intake' | 'strategy' | 'in_progress' | 'review' | 'client_review' | 'revision' | 'delivered' | 'completed';
export type Priority = 'low' | 'medium' | 'high' | 'urgent';
export type TeamRole = 'account_manager' | 'strategist' | 'copywriter' | 'designer' | 'motion_designer' | 'producer' | 'quality_reviewer' | 'traffic_manager';

export interface BriefField {
  id: string;
  label: string;
  labelAr: string;
  type: 'text' | 'textarea' | 'select' | 'multiselect' | 'date' | 'file' | 'number';
  placeholder?: string;
  placeholderAr?: string;
  hint?: string;
  hintAr?: string;
  example?: string;
  exampleAr?: string;
  required: boolean;
  options?: { value: string; label: string; labelAr: string }[];
  value?: string | string[];
}

export interface BriefTemplate {
  id: string;
  type: ProjectType;
  name: string;
  nameAr: string;
  icon: string;
  description: string;
  descriptionAr: string;
  steps: BriefStep[];
}

export interface BriefStep {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  fields: BriefField[];
}

export interface Brief {
  id: string;
  clientName: string;
  clientEmail: string;
  companyName: string;
  projectType: ProjectType;
  status: BriefStatus;
  completenessScore: number;
  originalContent: Record<string, any>;
  enhancedContent?: Record<string, any>;
  missingFields: string[];
  suggestedQuestions: string[];
  attachments: Attachment[];
  createdAt: string;
  updatedAt: string;
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
}

export interface Project {
  id: string;
  briefId: string;
  name: string;
  nameAr: string;
  type: ProjectType;
  status: ProjectStatus;
  priority: Priority;
  client: string;
  startDate: string;
  dueDate: string;
  progress: number;
  teamMembers: string[];
  deliverables: Deliverable[];
  workflowStages: WorkflowStage[];
  currentStage: string;
  estimatedHours: number;
  actualHours: number;
  revisionCount: number;
  createdAt: string;
}

export interface Deliverable {
  id: string;
  name: string;
  nameAr: string;
  type: 'design' | 'copy' | 'video' | 'motion' | 'strategy' | 'other';
  status: 'pending' | 'in_progress' | 'review' | 'approved' | 'delivered';
  assignedTo: string;
  dueDate: string;
  specs?: string;
  checklist: ChecklistItem[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  textAr: string;
  checked: boolean;
}

export interface WorkflowStage {
  id: string;
  name: string;
  nameAr: string;
  order: number;
  status: 'pending' | 'active' | 'completed' | 'blocked';
  assignedRole: TeamRole;
  estimatedDays: number;
  actualDays?: number;
  requiresApproval: boolean;
  dependencies: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  nameAr: string;
  role: TeamRole;
  avatar: string;
  email: string;
  capacity: number;
  activeProjects: number;
  activeTasks: number;
  skills: string[];
}

export interface Alert {
  id: string;
  type: 'info' | 'warning' | 'danger' | 'success';
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  projectId?: string;
  read: boolean;
  createdAt: string;
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  content: string;
  isInternal: boolean;
  createdAt: string;
  taskId?: string;
  briefId?: string;
}

export const PROJECT_TYPE_INFO: Record<ProjectType, { name: string; nameAr: string; icon: string; color: string }> = {
  awareness_campaign: { name: 'Awareness Campaign', nameAr: 'حملة توعوية', icon: '📢', color: '#6366f1' },
  social_content: { name: 'Social Media Content', nameAr: 'محتوى سوشيال ميديا', icon: '📱', color: '#8b5cf6' },
  video: { name: 'Video Production', nameAr: 'إنتاج فيديو', icon: '🎬', color: '#ec4899' },
  motion_graphics: { name: 'Motion Graphics', nameAr: 'موشن جرافيك', icon: '✨', color: '#f59e0b' },
  product_launch: { name: 'Product Launch', nameAr: 'إطلاق منتج', icon: '🚀', color: '#10b981' },
  brand_identity: { name: 'Brand Identity', nameAr: 'هوية بصرية', icon: '🎨', color: '#3b82f6' },
  event: { name: 'Event', nameAr: 'فعالية', icon: '🎪', color: '#f97316' },
  annual_report: { name: 'Annual Report', nameAr: 'تقرير سنوي', icon: '📊', color: '#14b8a6' },
};

export const TEAM_ROLE_INFO: Record<TeamRole, { name: string; nameAr: string; icon: string }> = {
  account_manager: { name: 'Account Manager', nameAr: 'مدير حساب', icon: '👔' },
  strategist: { name: 'Strategist', nameAr: 'استراتيجي', icon: '🧠' },
  copywriter: { name: 'Copywriter', nameAr: 'كاتب محتوى', icon: '✍️' },
  designer: { name: 'Designer', nameAr: 'مصمم', icon: '🎨' },
  motion_designer: { name: 'Motion Designer', nameAr: 'مصمم موشن', icon: '🎬' },
  producer: { name: 'Producer', nameAr: 'منتج', icon: '🎥' },
  quality_reviewer: { name: 'Quality Reviewer', nameAr: 'مراجع جودة', icon: '✅' },
  traffic_manager: { name: 'Traffic Manager', nameAr: 'مدير ترافيك', icon: '🚦' },
};
