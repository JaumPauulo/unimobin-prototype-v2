
export type Page = 'home' | 'inicio' | 'trilhas' | 'comunidade' | 'ranking' | 'configuracoes' | 'unidades' | 'usuarios' | 'seguranca' | 'perfil' | 'learning' | 'banned';

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  type: 'video' | 'pdf' | 'quiz';
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  duration: string;
  progress: number;
  icon: string;
  category: string;
  img: string;
  description: string;
  saved?: boolean;
  liked?: boolean;
  modules?: Module[];
  students?: string;
}

export interface Trilha {
  id: string;
  title: string;
  courseCount: number;
  completion: number;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  img: string;
  category: string;
  saved?: boolean;
  liked?: boolean;
  students?: string;
  description?: string;
  courses?: Course[];
}

export interface DiscussionComment {
  id: string;
  author: string;
  authorId: string;
  text: string;
  time: string;
  avatar: string;
}

export interface Discussion {
  id: string;
  title: string;
  content: string;
  author: string;
  authorId: string;
  role: string;
  time: string;
  category: 'Destaque' | 'Dúvidas' | 'Dicas' | 'Atualizações' | 'Repost';
  likes: number;
  image?: string;
  comments: DiscussionComment[];
  isRepost?: boolean;
  originalPost?: Discussion;
  repostComment?: string;
}

export interface Notification {
  id: string;
  type: 'moderation' | 'system' | 'social';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface Unit {
  id: string;
  name: string;
  code: string;
  company: string;
  status: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  companies: string;
  tags: string[];
  status: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  status: 'Ativo' | 'Inativo';
  color: string;
}