"use client"

import { useState } from "react"
import { Download, Filter, MoreHorizontal, Search, Trash, UserPlus } from "lucide-react"

import { Button } from "@/ui-components/button"
import { Input } from "@/ui-components/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/ui-components/table"
import { Badge } from "@/ui-components/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/ui-components/avatar"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/ui-components/pagination"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/ui-components/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/ui-components/dialog"
import { Navbar } from "@/layout/navbar"
import { Sidebar } from "@/layout/sidebar"
import { useMobile } from "@/hooks/use-mobile"
import { Card, CardContent, CardFooter, CardHeader } from "@/ui-components/card"
import { Checkbox } from "@/ui-components/checkbox"

// Mock data
const users = [
  {
    id: "1",
    name: "Olivia Martin",
    email: "olivia.martin@example.com",
    role: "Admin",
    status: "Active",
    lastActive: "5 mins ago",
    avatar: "https://github.com/shadcn.png",
  },
  {
    id: "2",
    name: "Jackson Lee",
    email: "jackson.lee@example.com",
    role: "Manager",
    status: "Active",
    lastActive: "10 mins ago",
    avatar: "",
  },
  {
    id: "3",
    name: "Isabella Nguyen",
    email: "isabella.nguyen@example.com",
    role: "User",
    status: "Inactive",
    lastActive: "3 hours ago",
    avatar: "https://github.com/vercel.png",
  },
  {
    id: "4",
    name: "William Kim",
    email: "william.kim@example.com",
    role: "User",
    status: "Active",
    lastActive: "1 day ago",
    avatar: "",
  },
  {
    id: "5",
    name: "Sofia Davis",
    email: "sofia.davis@example.com",
    role: "User",
    status: "Suspended",
    lastActive: "5 days ago",
    avatar: "",
  },
  {
    id: "6",
    name: "James Johnson",
    email: "james.johnson@example.com",
    role: "Manager",
    status: "Active",
    lastActive: "Just now",
    avatar: "",
  },
  {
    id: "7",
    name: "Mateo Rodriguez",
    email: "mateo.rodriguez@example.com",
    role: "User",
    status: "Active",
    lastActive: "2 hours ago",
    avatar: "",
  },
  {
    id: "8",
    name: "Eva Chen",
    email: "eva.chen@example.com",
    role: "User",
    status: "Pending",
    lastActive: "Never",
    avatar: "",
  },
]

export default function UsersPage() {
  const isMobile = useMobile()
  const [selectedUsers, setSelectedUsers] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  // Filter users based on search query and filters
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesRole = roleFilter === "all" || user.role.toLowerCase() === roleFilter.toLowerCase()
    const matchesStatus = statusFilter === "all" || user.status.toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesRole && matchesStatus
  })

  const toggleSelectUser = (userId: string) => {
    setSelectedUsers((prev) => (prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]))
  }

  const toggleSelectAll = () => {
    if (selectedUsers.length === filteredUsers.length) {
      setSelectedUsers([])
    } else {
      setSelectedUsers(filteredUsers.map((user) => user.id))
    }
  }

  const handleDeleteSelected = () => {
    // In a real app, you would call an API to delete the users
    console.log("Deleting users:", selectedUsers)
    setSelectedUsers([])
    setShowDeleteDialog(false)
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "success"
      case "inactive":
        return "secondary"
      case "suspended":
        return "destructive"
      case "pending":
        return "warning"
      default:
        return "outline"
    }
  }

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen bg-muted/20">
        {!isMobile && (
          <aside className="w-64 border-r bg-background hidden md:block">
            <Sidebar />
          </aside>
        )}
        <main className="flex-1">
          <div className="container py-6">
            <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Users</h1>
                <p className="text-muted-foreground">Manage your users and their permissions.</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Download className="mr-2 h-4 w-4" />
                  Export
                </Button>
                <Button size="sm">
                  <UserPlus className="mr-2 h-4 w-4" />
                  Add User
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
                  <div className="relative w-full md:w-72">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Search users..."
                      className="w-full pl-8"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col md:flex-row gap-2">
                    <div className="flex items-center gap-2">
                      <Filter className="h-4 w-4 text-muted-foreground" />
                      <Select value={roleFilter} onValueChange={setRoleFilter}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Filter by role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Roles</SelectItem>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="manager">Manager</SelectItem>
                          <SelectItem value="user">User</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="suspended">Suspended</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="border-t">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-12">
                          <Checkbox
                            checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                            onCheckedChange={toggleSelectAll}
                            aria-label="Select all"
                          />
                        </TableHead>
                        <TableHead>User</TableHead>
                        <TableHead className="hidden md:table-cell">Role</TableHead>
                        <TableHead className="hidden md:table-cell">Status</TableHead>
                        <TableHead className="hidden md:table-cell">Last Active</TableHead>
                        <TableHead className="w-12"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredUsers.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={6} className="h-24 text-center">
                            No users found.
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredUsers.map((user) => (
                          <TableRow key={user.id}>
                            <TableCell>
                              <Checkbox
                                checked={selectedUsers.includes(user.id)}
                                onCheckedChange={() => toggleSelectUser(user.id)}
                                aria-label={`Select ${user.name}`}
                              />
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                <Avatar>
                                  {user.avatar ? (
                                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                                  ) : null}
                                  <AvatarFallback>
                                    {user.name.charAt(0)}
                                    {user.name.split(" ")[1]?.charAt(0)}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium">{user.name}</div>
                                  <div className="text-sm text-muted-foreground">{user.email}</div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">{user.role}</TableCell>
                            <TableCell className="hidden md:table-cell">
                              <Badge variant={getStatusBadgeVariant(user.status)}>{user.status}</Badge>
                            </TableCell>
                            <TableCell className="hidden md:table-cell">{user.lastActive}</TableCell>
                            <TableCell>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">More options</span>
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col md:flex-row items-center justify-between p-4 md:p-6 border-t">
                <div className="flex items-center gap-2 mb-4 md:mb-0">
                  {selectedUsers.length > 0 && (
                    <Button variant="destructive" size="sm" onClick={() => setShowDeleteDialog(true)}>
                      <Trash className="mr-2 h-4 w-4" />
                      Delete Selected
                    </Button>
                  )}
                  <p className="text-sm text-muted-foreground">
                    {selectedUsers.length > 0
                      ? `${selectedUsers.length} of ${filteredUsers.length} row(s) selected.`
                      : `${filteredUsers.length} user(s)`}
                  </p>
                </div>
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious href="#" />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#" isActive>
                        1
                      </PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#">2</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#">3</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationEllipsis />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext href="#" />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </CardFooter>
            </Card>
          </div>
        </main>
      </div>

      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete the selected users and remove their data from
              our servers.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteSelected}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
