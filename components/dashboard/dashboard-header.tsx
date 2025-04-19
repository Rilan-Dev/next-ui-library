"use client";

import Link from "next/link";
import { Bell, Menu, Search, User, Database } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";

interface DashboardHeaderProps {
  toggleSidebar: () => void;
  className?: string;
}

export function DashboardHeader({ toggleSidebar, className }: DashboardHeaderProps) {
  const [notifications, setNotifications] = useState(3);
  const { theme } = useTheme();
  const isGradientTheme = theme === "royal-blue" || theme === "sky-blue-dark";

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 w-full items-center justify-between px-4 shadow-sm border-b bg-background transition-all duration-300",
        isGradientTheme && "gradient-transition",
        theme === "royal-blue" && "bg-gradient-to-r from-[#0288d1] to-[#01579b]",
        isGradientTheme && theme === "sky-blue-dark" && "bg-gradient-to-br from-[#90CAF9] to-[#82B1FF]",
        className,
      )}
    >
      <div className="flex items-center gap-2 md:gap-4">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={toggleSidebar}
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary p-1">
            <Database className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="hidden text-xl font-bold md:inline-block">
            Data Catalog
          </span>
        </Link>

        <div className="hidden md:block">
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search databases, objects..."
              className="w-[200px] pl-8 md:w-[300px] lg:w-[400px]"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          {notifications > 0 && (
            <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {notifications}
            </span>
          )}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
