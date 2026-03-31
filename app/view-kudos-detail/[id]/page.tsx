"use client";

import { useParams } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { Badge, Button, Card, CardContent, CardHeader } from "@aes/ui";
import { useRouter } from "next/router";

export default function KudosDetailPage() {
  const { kudosId } = useParams();
  const { orgId, userId } = useAuth();
  const router = useRouter();

  const kudos = useQuery("getKudosById", { kudosId, orgId });

  if (!kudos) {
    return (
      <Card>
        <CardHeader>
          <h2>Kudos Not Found</h2>
        </CardHeader>
        <CardContent>
          <p>The kudos entry you are looking for does not exist.</p>
          <Button onClick={() => router.back()}>Back</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <h2>Kudos Detail</h2>
      </CardHeader>
      <CardContent>
        <div>
          <h3>From: {kudos.senderName}</h3>
          <h3>To: {kudos.receiverName}</h3>
          <p>{kudos.message}</p>
          <Badge>{kudos.status}</Badge>
        </div>
        <Button onClick={() => router.back()}>Back</Button>
      </CardContent>
    </Card>
  );
}
