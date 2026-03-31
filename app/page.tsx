"use client";

import { Button, Card, CardContent, CardHeader } from "@aes/ui";
import { useAuth } from "@clerk/nextjs";

export default function DashboardPage() {
  const { orgId } = useAuth();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Welcome to Team Shoutout Board</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Post Kudos</h2>
          </CardHeader>
          <CardContent>
            <p>Allows employees to post kudos to the board.</p>
            <Button href="/post-kudos" className="mt-4">Go to Post Kudos</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">Browse Wall of Recognition</h2>
          </CardHeader>
          <CardContent>
            <p>Allows employees to browse all kudos entries.</p>
            <Button href="/browse-wall-of-recognition" className="mt-4">Go to Wall of Recognition</Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <h2 className="text-xl font-semibold">View Kudos Detail</h2>
          </CardHeader>
          <CardContent>
            <p>Allows employees to view details of a specific kudos entry.</p>
            <Button href="/view-kudos-detail" className="mt-4">Go to Kudos Detail</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
