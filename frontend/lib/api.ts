import { FamilyMember } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getFamilyMembers(): Promise<FamilyMember[]> {
  const res = await fetch(`${API_URL}/api/family`);
  if (!res.ok) throw new Error("Failed to fetch family members");
  return res.json();
}

export async function getFamilyMember(id: string): Promise<FamilyMember> {
  const res = await fetch(`${API_URL}/api/family/${id}`);
  if (!res.ok) throw new Error("Failed to fetch family member");
  return res.json();
}

export async function createFamilyMember(member: Omit<FamilyMember, "id" | "storyCount">): Promise<FamilyMember> {
  const res = await fetch(`${API_URL}/api/family`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(member),
  });
  if (!res.ok) throw new Error("Failed to create family member");
  return res.json();
}
