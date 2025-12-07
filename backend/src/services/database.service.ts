import { FamilyMember, TimelineEvent } from '../types';
import { supabase } from '../config/supabase';

export class DatabaseService {
  
  // Family Members
  async getAllMembers(): Promise<FamilyMember[]> {
    const { data, error } = await supabase
      .from('members')
      .select('*');
    
    if (error) throw error;
    return data as FamilyMember[];
  }

  async getMemberById(id: string): Promise<FamilyMember | undefined> {
    const { data, error } = await supabase
      .from('members')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) return undefined;
    return data as FamilyMember;
  }

  async createMember(member: FamilyMember): Promise<FamilyMember> {
    const { id, ...rest } = member;
    // If id exists, include it, otherwise let Supabase generate it
    const payload = id ? { id, ...rest } : rest;

    const { data, error } = await supabase
      .from('members')
      .insert(payload)
      .select()
      .single();

    if (error) throw error;
    return data as FamilyMember;
  }

  async updateMember(id: string, updates: Partial<FamilyMember>): Promise<FamilyMember | undefined> {
    const { data, error } = await supabase
      .from('members')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
      
    if (error) return undefined;
    return data as FamilyMember;
  }

  async deleteMember(id: string): Promise<boolean> {
    const { error } = await supabase
      .from('members')
      .delete()
      .eq('id', id);
      
    if (error) return false;
    return true;
  }

  // Timeline Events
  async getAllTimelineEvents(): Promise<TimelineEvent[]> {
    const { data, error } = await supabase
      .from('timelineEvents')
      .select('*');
      
    if (error) throw error;
    return data as TimelineEvent[];
  }

  async getTimelineEventsByMemberId(memberId: string): Promise<TimelineEvent[]> {
    const { data, error } = await supabase
      .from('timelineEvents')
      .select('*')
      .contains('associatedMemberIds', [memberId]);
      
    if (error) throw error;
    return data as TimelineEvent[];
  }
}

export const dbService = new DatabaseService();
