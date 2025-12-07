export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description?: string;
  category: 'Personal' | 'Work' | 'Education' | 'Family' | 'Other';
  associatedMemberIds?: string[]; // IDs of other family members involved
}

export interface Value {
  name: string;
  description: string;
  relatedTimelineEventIds?: string[];
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  birthDate: string; // ISO date string
  birthPlace?: string;
  bio: string; // Flattened text biography
  values: Value[];
  storyCount: number;
  fatherId?: string;
  motherId?: string;
}
