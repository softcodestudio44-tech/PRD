export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  techStack?: string[];
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  tags: string[];
  ownerId: string;
  owner: User;
  createdAt: string;
  updatedAt: string;
}

export interface PRD {
  id: string;
  ideaId: string;
  title: string;
  sections: PRDSection[];
  ownerId: string;
  owner: User;
  editors: string[]; // usernames with edit permission
  fingerprint: string;
  createdAt: string;
  updatedAt: string;
}

export interface PRDSection {
  id: string;
  heading: string;
  content: string;
}

export interface Branch {
  id: string;
  prdId: string;
  sections: PRDSection[];
  editors: string[]; // usernames who contributed
  status: "pending" | "merged" | "discarded";
  createdAt: string;
  updatedAt: string;
}

export interface DiffItem {
  sectionId: string;
  heading: string;
  original: string;
  modified: string;
  type: "added" | "removed" | "modified";
}

export interface ScantyNote {
  id: string;
  prdId: string;
  title: string;
  summary: string;
  owner: User;
  tags: string[];
  createdAt: string;
}

export type PermissionLevel = "owner" | "editor" | "viewer";

export interface Toast {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
}