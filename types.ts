
export interface Livestock {
  id: string;
  breed: string;
  age: string;
  weight: number;
  price: number;
  imageUrl: string;
  videoUrl?: string;
  description: string;
  additionalDetails?: string;
  likes: number;
  views: number;
  comments: Comment[];
  createdAt: number;
}

export interface Comment {
  id: string;
  user: string;
  text: string;
  timestamp: number;
}

export interface Notification {
  id: string;
  type: 'inquiry' | 'view' | 'like';
  message: string;
  itemId: string;
  itemBreed: string;
  viewerEmail?: string; // Track who is looking
  timestamp: number;
  read: boolean;
}

export interface User {
  isAdmin: boolean;
}
