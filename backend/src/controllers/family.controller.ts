import { Request, Response } from 'express';
import { dbService } from '../services/database.service';
import { FamilyMember } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const getMembers = async (req: Request, res: Response) => {
  try {
    const members = await dbService.getAllMembers();
    res.json(members);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch members', error });
  }
};

export const getMemberById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const member = await dbService.getMemberById(id);
    if (member) {
      // Also fetch timeline events for this member
      const events = await dbService.getTimelineEventsByMemberId(id);
      res.json({ ...member, timelineEvents: events });
    } else {
      res.status(404).json({ message: 'Member not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch member', error });
  }
};

export const createMember = async (req: Request, res: Response) => {
  const memberData: Omit<FamilyMember, 'id'> = req.body;
  const newMember: FamilyMember = {
    ...memberData,
    id: uuidv4(),
    storyCount: 0,
    values: memberData.values || [],
  };
  try {
    const createdMember = await dbService.createMember(newMember);
    res.status(201).json(createdMember);
  } catch (error) {
    res.status(500).json({ message: 'Failed to create member', error });
  }
};

export const updateMember = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates: Partial<FamilyMember> = req.body;
  try {
    const updatedMember = await dbService.updateMember(id, updates);
    if (updatedMember) {
      res.json(updatedMember);
    } else {
      res.status(404).json({ message: 'Member not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Failed to update member', error });
  }
};

export const deleteMember = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const success = await dbService.deleteMember(id);
    if (success) {
      res.status(204).send();
    } else {
      res.status(404).json({ message: 'Member not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete member', error });
  }
};
