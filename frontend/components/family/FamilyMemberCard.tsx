import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { User } from "lucide-react";
import { FamilyMember } from "@/types";

interface FamilyMemberCardProps {
  member: FamilyMember;
}

export function FamilyMemberCard({ member }: FamilyMemberCardProps) {
  return (
    <Card className="hover:bg-accent/50 transition-colors">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium">{member.name}</CardTitle>
        <User className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-sm text-muted-foreground mb-4">
          {member.relation} • Born {new Date(member.birthDate).getFullYear()}
        </div>
        <div className="flex justify-between items-center">
          <div className="text-xs text-muted-foreground">
            {member.storyCount} Stories Recorded
          </div>
          <Link href={`/dashboard/family/${member.id}`}>
            <Button variant="secondary" size="sm">
              View Profile
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
