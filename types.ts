import { ReactNode } from 'react';

export enum AppView {
  WELCOME = 'WELCOME',
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD'
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
}

export interface User {
  name: string;
  email: string;
}