'use client';
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Brief, Project, TeamMember, Alert, Comment } from '@/types';
import { initialBriefs, initialProjects, initialTeam, initialAlerts } from '@/data/mock';

interface AppState {
  briefs: Brief[];
  projects: Project[];
  team: TeamMember[];
  alerts: Alert[];
  comments: Comment[];
  currentView: string;
  selectedProject: string | null;
  selectedBrief: string | null;
  sidebarOpen: boolean;
  language: 'ar' | 'en';
}

type Action =
  | { type: 'ADD_BRIEF'; payload: Brief }
  | { type: 'UPDATE_BRIEF'; payload: { id: string; updates: Partial<Brief> } }
  | { type: 'ADD_PROJECT'; payload: Project }
  | { type: 'UPDATE_PROJECT'; payload: { id: string; updates: Partial<Project> } }
  | { type: 'SET_VIEW'; payload: string }
  | { type: 'SELECT_PROJECT'; payload: string | null }
  | { type: 'SELECT_BRIEF'; payload: string | null }
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'MARK_ALERT_READ'; payload: string }
  | { type: 'ADD_ALERT'; payload: Alert }
  | { type: 'ADD_COMMENT'; payload: Comment }
  | { type: 'UPDATE_TEAM_MEMBER'; payload: { id: string; updates: Partial<TeamMember> } }
  | { type: 'SET_LANGUAGE'; payload: 'ar' | 'en' };

const initialState: AppState = {
  briefs: initialBriefs,
  projects: initialProjects,
  team: initialTeam,
  alerts: initialAlerts,
  comments: [],
  currentView: 'dashboard',
  selectedProject: null,
  selectedBrief: null,
  sidebarOpen: true,
  language: 'ar',
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'ADD_BRIEF':
      return { ...state, briefs: [action.payload, ...state.briefs] };
    case 'UPDATE_BRIEF':
      return { ...state, briefs: state.briefs.map(b => b.id === action.payload.id ? { ...b, ...action.payload.updates } : b) };
    case 'ADD_PROJECT':
      return { ...state, projects: [action.payload, ...state.projects] };
    case 'UPDATE_PROJECT':
      return { ...state, projects: state.projects.map(p => p.id === action.payload.id ? { ...p, ...action.payload.updates } : p) };
    case 'SET_VIEW':
      return { ...state, currentView: action.payload, selectedProject: null, selectedBrief: null };
    case 'SELECT_PROJECT':
      return { ...state, selectedProject: action.payload };
    case 'SELECT_BRIEF':
      return { ...state, selectedBrief: action.payload };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'MARK_ALERT_READ':
      return { ...state, alerts: state.alerts.map(a => a.id === action.payload ? { ...a, read: true } : a) };
    case 'ADD_ALERT':
      return { ...state, alerts: [action.payload, ...state.alerts] };
    case 'ADD_COMMENT':
      return { ...state, comments: [...state.comments, action.payload] };
    case 'UPDATE_TEAM_MEMBER':
      return { ...state, team: state.team.map(m => m.id === action.payload.id ? { ...m, ...action.payload.updates } : m) };
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    default:
      return state;
  }
}

const AppContext = createContext<{ state: AppState; dispatch: React.Dispatch<Action> } | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return React.createElement(AppContext.Provider, { value: { state, dispatch } }, children);
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}
