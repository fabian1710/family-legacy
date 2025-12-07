"use client";

import { useEffect, useState } from "react";
import { FamilyMemberCard } from "@/components/family/FamilyMemberCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { FamilyMember } from "@/types";
import { getFamilyMembers, createFamilyMember } from "@/lib/api";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { useTranslations } from 'next-intl';

export default function FamilyTreePage() {
  const t = useTranslations('Family');
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [newMember, setNewMember] = useState<Partial<FamilyMember>>({
    name: "",
    relation: "",
    birthDate: "",
    birthPlace: "",
    bio: "",
    values: [],
  });

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    try {
      const data = await getFamilyMembers();
      setMembers(data);
    } catch (error) {
      console.error("Failed to load members:", error);
    }
  };

  const handleCreate = async () => {
    try {
      if (!newMember.name || !newMember.relation || !newMember.birthDate) return;
      
      await createFamilyMember(newMember as any); // Type assertion for simplicity in this step
      setIsOpen(false);
      setNewMember({
        name: "",
        relation: "",
        birthDate: "",
        birthPlace: "",
        bio: "",
        values: [],
      });
      loadMembers();
    } catch (error) {
      console.error("Failed to create member:", error);
    }
  };

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">{t('title')}</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              {t('addMember')}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>{t('addMemberDialogTitle')}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  {t('name')}
                </Label>
                <Input
                  id="name"
                  value={newMember.name}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="relation" className="text-right">
                  {t('relation')}
                </Label>
                <Input
                  id="relation"
                  value={newMember.relation}
                  onChange={(e) => setNewMember({ ...newMember, relation: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="birthDate" className="text-right">
                  {t('birthDate')}
                </Label>
                <Input
                  id="birthDate"
                  type="date"
                  value={newMember.birthDate}
                  onChange={(e) => setNewMember({ ...newMember, birthDate: e.target.value })}
                  className="col-span-3"
                />
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="birthPlace" className="text-right">
                  {t('birthPlace')}
                </Label>
                <Input
                  id="birthPlace"
                  value={newMember.birthPlace}
                  onChange={(e) => setNewMember({ ...newMember, birthPlace: e.target.value })}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="bio" className="text-right">
                  {t('bio')}
                </Label>
                <Textarea
                  id="bio"
                  value={newMember.bio}
                  onChange={(e) => setNewMember({ ...newMember, bio: e.target.value })}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleCreate}>{t('saveChanges')}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <FamilyMemberCard key={member.id} member={member} />
        ))}
      </div>
    </div>
  );
}
