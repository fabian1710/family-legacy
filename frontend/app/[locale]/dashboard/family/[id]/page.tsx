"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FamilyMember, TimelineEvent } from "@/types";
import { getFamilyMember, getFamilyMembers } from "@/lib/api";
import { useTranslations } from 'next-intl';

export default function MemberProfilePage({ params }: { params: { id: string } }) {
  const t = useTranslations('MemberProfile');
  const [filterMemberId, setFilterMemberId] = useState<string>("all");
  const [member, setMember] = useState<FamilyMember | null>(null);
  const [otherMembers, setOtherMembers] = useState<FamilyMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [memberData, allMembers] = await Promise.all([
          getFamilyMember(params.id),
          getFamilyMembers()
        ]);
        setMember(memberData);
        setOtherMembers(allMembers.filter(m => m.id !== params.id));
      } catch (error) {
        console.error("Failed to load member data:", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [params.id]);

  if (loading) return <div>Loading...</div>;
  if (!member) return <div>Member not found</div>;

  // In a real app, timeline events would be fetched separately or included in the member object
  // For this refactor, we are assuming they are included in the response for simplicity as per controller
  const timelineEvents: TimelineEvent[] = (member as any).timelineEvents || [];

  const filteredEvents = filterMemberId === "all"
    ? timelineEvents
    : timelineEvents.filter(event => event.associatedMemberIds?.includes(filterMemberId));

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{member.name}</h2>
          <p className="text-muted-foreground">
            {member.relation} • {t('born')} {new Date(member.birthDate).toLocaleDateString()} {t('in')} {member.birthPlace}
          </p>
        </div>
        <Button>{t('startNewInterview')}</Button>
      </div>

      <Tabs defaultValue="biography" className="space-y-4">
        <TabsList>
          <TabsTrigger value="biography">{t('biography')}</TabsTrigger>
          <TabsTrigger value="values">{t('values')}</TabsTrigger>
          <TabsTrigger value="timeline">{t('timeline')}</TabsTrigger>
          <TabsTrigger value="topics">{t('openTopics')}</TabsTrigger>
        </TabsList>

        <TabsContent value="biography" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t('biography')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="leading-7 text-muted-foreground">
                {member.bio}
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="values" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t('coreValues')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {member.values.map((value) => (
                  <Card key={value.name} className="bg-secondary/10 border-secondary/20">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{value.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">{t('lifeEvents')}</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">{t('filterByMember')}</span>
              <Select value={filterMemberId} onValueChange={setFilterMemberId}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder={t('allMembers')} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">{t('allMembers')}</SelectItem>
                  {otherMembers.map(m => (
                    <SelectItem key={m.id} value={m.id}>{m.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-8">
                {filteredEvents.length > 0 ? (
                  filteredEvents.map((event) => (
                    <div key={event.id} className="flex items-start">
                      <div className="w-16 text-sm text-muted-foreground pt-1">{event.year}</div>
                      <div className="ml-4 border-l-2 pl-4 border-primary/20 flex-1 pb-6 last:pb-0">
                        <div className="flex items-center justify-between">
                           <p className="text-sm font-medium leading-none">{event.title}</p>
                           <span className="text-xs px-2 py-1 rounded-full bg-secondary/20 text-secondary-foreground">
                             {event.category}
                           </span>
                        </div>
                        {event.description && (
                          <p className="text-sm text-muted-foreground mt-1">{event.description}</p>
                        )}
                        {event.associatedMemberIds && event.associatedMemberIds.length > 0 && (
                           <div className="mt-2 flex gap-1">
                             {event.associatedMemberIds.map(id => {
                               const m = otherMembers.find(om => om.id === id);
                               return m ? (
                                 <span key={id} className="text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
                                   {t('with')} {m.name}
                                 </span>
                               ) : null;
                             })}
                           </div>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    {t('noEvents')}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="topics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{t('suggestedTopics')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                <li className="flex items-start space-x-4 p-4 rounded-lg bg-muted/50">
                  <div className="flex-1">
                    <h4 className="font-semibold">Time in the Navy</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      You haven't asked much about his service years. Ask about his daily routine or friends he made.
                    </p>
                  </div>
                  <Button size="sm">{t('startSession')}</Button>
                </li>
                <li className="flex items-start space-x-4 p-4 rounded-lg bg-muted/50">
                   <div className="flex-1">
                    <h4 className="font-semibold">Meeting Grandma Mary</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      The details of their first date are missing. Ask where they went.
                    </p>
                  </div>
                  <Button size="sm">{t('startSession')}</Button>
                </li>
              </ul>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
