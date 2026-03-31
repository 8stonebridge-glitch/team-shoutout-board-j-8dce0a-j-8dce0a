"use client";

import { Home, LayoutDashboard, Send, Eye } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Card, CardHeader, CardContent } from "@aes/ui";

export function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Dashboard", icon: <Home /> },
    { href: "/post-kudos", label: "Post Kudos", icon: <Send /> },
    { href: "/browse-wall-of-recognition", label: "Browse Wall of Recognition", icon: <LayoutDashboard /> },
    { href: "/view-kudos-detail", label: "View Kudos Detail", icon: <Eye /> },
  ];

  return (
    <Card className="w-64 min-h-screen bg-gray-950 text-white">
      <CardHeader>
        <h1 className="text-xl font-bold">Team Shoutout Board</h1>
      </CardHeader>
      <CardContent>
        <nav>
          <ul>
            {links.map((link) => (
              <li key={link.href} className={pathname === link.href ? "bg-gray-800" : ""}>
                <Link href={link.href} className="flex items-center p-4 hover:bg-gray-800">
                  {link.icon}
                  <span className="ml-3">{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </CardContent>
    </Card>
  );
}
