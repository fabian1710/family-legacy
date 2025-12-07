"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Mic } from "lucide-react";
import Link from "next/link";
import { useTranslations } from 'next-intl';

export default function DashboardPage() {
  const t = useTranslations('Dashboard');
  const [healthStatus, setHealthStatus] = useState<string>("Checking...");

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/health`);
        const data = await res.json();
        console.log("Backend health:", data);
        setHealthStatus("Connected");
      } catch (error) {
        console.error("Backend connection failed:", error);
        setHealthStatus("Disconnected");
      }
    };
    checkHealth();
  }, []);

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-bold tracking-tight">{t('title')}</h2>
          <span className={`text-sm px-2 py-1 rounded-full ${
            healthStatus === "Connected" ? "bg-green-100 text-green-800" : 
            healthStatus === "Disconnected" ? "bg-red-100 text-red-800" : "bg-gray-100 text-gray-800"
          }`}>
            {t('backendStatus')}: {healthStatus}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Link href="/dashboard/record">
            <Button>
              <Mic className="mr-2 h-4 w-4" />
              {t('startRecording')}
            </Button>
          </Link>
          <Link href="/dashboard/family">
            <Button variant="outline">
              <PlusCircle className="mr-2 h-4 w-4" />
              {t('addMember')}
            </Button>
          </Link>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t('totalRecordings')}
            </CardTitle>
            <Mic className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              +2 from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t('familyMembers')}
            </CardTitle>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              className="h-4 w-4 text-muted-foreground"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24</div>
            <p className="text-xs text-muted-foreground">
              {t('activeProfiles')}
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>{t('recentActivity')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Interview with Grandpa Robert
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Yesterday at 2:00 PM
                  </p>
                </div>
                <div className="ml-auto font-medium">45 min</div>
              </div>
              <div className="flex items-center">
                <div className="ml-4 space-y-1">
                  <p className="text-sm font-medium leading-none">
                    Added "Trip to Turkey" Event
                  </p>
                  <p className="text-sm text-muted-foreground">
                    2 days ago
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
