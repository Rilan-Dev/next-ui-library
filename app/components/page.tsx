"use client"

import { useState } from "react"
import { Info } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/ui-components/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/ui-components/avatar"
import { Badge } from "@/ui-components/badge"
import { Button } from "@/ui-components/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/ui-components/card"
import { Checkbox } from "@/ui-components/checkbox"
import { Input } from "@/ui-components/input"
import { Progress } from "@/ui-components/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/ui-components/select"
import { Skeleton } from "@/ui-components/skeleton"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ui-components/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/ui-components/tooltip"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/ui-components/breadcrumb"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/ui-components/dialog"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/ui-components/table"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/ui-components/pagination"

export default function ComponentsPage() {
  const [activeTab, setActiveTab] = useState("buttons")

  return (
    <div className="container py-10">
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Component Explorer</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex flex-col space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Component Explorer</h1>
          <p className="text-muted-foreground mt-2">
            Explore and interact with all available UI components in the library.
          </p>
        </div>

        <Alert className="mb-4">
          <Info className="h-4 w-4" />
          <AlertTitle>Tip!</AlertTitle>
          <AlertDescription>Click on any component to view its props and usage details.</AlertDescription>
        </Alert>

        <Tabs defaultValue="buttons" onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-4 md:grid-cols-8 lg:w-auto">
            <TabsTrigger value="buttons">Buttons</TabsTrigger>
            <TabsTrigger value="inputs">Inputs</TabsTrigger>
            <TabsTrigger value="cards">Cards</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
            <TabsTrigger value="navigation">Navigation</TabsTrigger>
            <TabsTrigger value="overlay">Overlay</TabsTrigger>
            <TabsTrigger value="layout">Layout</TabsTrigger>
          </TabsList>

          <TabsContent value="buttons" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6">Buttons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ComponentCard
                title="Button Variants"
                description="Different button styles for various purposes."
                preview={
                  <div className="flex flex-wrap gap-2">
                    <Button variant="default">Default</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="link">Link</Button>
                  </div>
                }
                code={`<Button variant="default">Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>`}
                props={[
                  {
                    name: "variant",
                    type: "'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'",
                    default: "default",
                    description: "The visual style of the button",
                  },
                  {
                    name: "size",
                    type: "'default' | 'sm' | 'lg' | 'icon'",
                    default: "default",
                    description: "The size of the button",
                  },
                  {
                    name: "asChild",
                    type: "boolean",
                    default: "false",
                    description: "Whether to render as a child component",
                  },
                ]}
              />

              <ComponentCard
                title="Button Sizes"
                description="Buttons in different sizes."
                preview={
                  <div className="flex flex-wrap items-center gap-2">
                    <Button size="default">Default</Button>
                    <Button size="sm">Small</Button>
                    <Button size="lg">Large</Button>
                    <Button size="icon">
                      <Info className="h-4 w-4" />
                    </Button>
                  </div>
                }
                code={`<Button size="default">Default</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Info className="h-4 w-4" /></Button>`}
              />
            </div>
          </TabsContent>

          <TabsContent value="inputs" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6">Inputs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ComponentCard
                title="Text Input"
                description="Basic text input field."
                preview={
                  <div className="flex flex-col gap-2 w-full">
                    <Input placeholder="Enter your name" />
                    <Input placeholder="Disabled input" disabled />
                  </div>
                }
                code={`<Input placeholder="Enter your name" />
<Input placeholder="Disabled input" disabled />`}
                props={[
                  { name: "type", type: "string", default: "text", description: "HTML input type" },
                  { name: "disabled", type: "boolean", default: "false", description: "Whether the input is disabled" },
                  { name: "placeholder", type: "string", description: "Placeholder text" },
                ]}
              />

              <ComponentCard
                title="Checkbox"
                description="Checkbox input component."
                preview={
                  <div className="flex items-center space-x-2">
                    <Checkbox id="terms" />
                    <label
                      htmlFor="terms"
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      Accept terms and conditions
                    </label>
                  </div>
                }
                code={`<div className="flex items-center space-x-2">
  <Checkbox id="terms" />
  <label
    htmlFor="terms"
    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
  >
    Accept terms and conditions
  </label>
</div>`}
              />

              <ComponentCard
                title="Select"
                description="Dropdown select component."
                preview={
                  <Select>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Select a fruit" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apple">Apple</SelectItem>
                      <SelectItem value="banana">Banana</SelectItem>
                      <SelectItem value="orange">Orange</SelectItem>
                      <SelectItem value="grape">Grape</SelectItem>
                    </SelectContent>
                  </Select>
                }
                code={`<Select>
  <SelectTrigger className="w-full">
    <SelectValue placeholder="Select a fruit" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
    <SelectItem value="orange">Orange</SelectItem>
    <SelectItem value="grape">Grape</SelectItem>
  </SelectContent>
</Select>`}
              />
            </div>
          </TabsContent>

          <TabsContent value="cards" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6">Cards</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ComponentCard
                title="Basic Card"
                description="Standard card with header, content, and footer."
                preview={
                  <Card className="w-full">
                    <CardHeader>
                      <CardTitle>Card Title</CardTitle>
                      <CardDescription>Card Description</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p>Card Content</p>
                    </CardContent>
                    <CardFooter>
                      <Button>Action</Button>
                    </CardFooter>
                  </Card>
                }
                code={`<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card Content</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>`}
              />
            </div>
          </TabsContent>

          <TabsContent value="data" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6">Data Display</h2>
            <div className="grid grid-cols-1 gap-4">
              <ComponentCard
                title="Table"
                description="Display tabular data."
                preview={
                  <Table>
                    <TableCaption>A list of recent invoices</TableCaption>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Invoice</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>INV001</TableCell>
                        <TableCell>Paid</TableCell>
                        <TableCell>Credit Card</TableCell>
                        <TableCell className="text-right">$250.00</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>INV002</TableCell>
                        <TableCell>Pending</TableCell>
                        <TableCell>PayPal</TableCell>
                        <TableCell className="text-right">$125.00</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                }
                code={`<Table>
  <TableCaption>A list of recent invoices</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Method</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV001</TableCell>
      <TableCell>Paid</TableCell>
      <TableCell>Credit Card</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
    <TableRow>
      <TableCell>INV002</TableCell>
      <TableCell>Pending</TableCell>
      <TableCell>PayPal</TableCell>
      <TableCell className="text-right">$125.00</TableCell>
    </TableRow>
  </TableBody>
</Table>`}
              />

              <ComponentCard
                title="Badge"
                description="Status indicators and labels."
                preview={
                  <div className="flex flex-wrap gap-2">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="info">Info</Badge>
                  </div>
                }
                code={`<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="info">Info</Badge>`}
              />

              <ComponentCard
                title="Avatar"
                description="User profile pictures with fallback."
                preview={
                  <div className="flex gap-2">
                    <Avatar>
                      <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
                      <AvatarFallback>VC</AvatarFallback>
                    </Avatar>
                    <Avatar>
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                  </div>
                }
                code={`<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
<Avatar>
  <AvatarImage src="https://github.com/vercel.png" alt="@vercel" />
  <AvatarFallback>VC</AvatarFallback>
</Avatar>
<Avatar>
  <AvatarFallback>JD</AvatarFallback>
</Avatar>`}
              />
            </div>
          </TabsContent>

          <TabsContent value="feedback" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6">Feedback</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ComponentCard
                title="Alert"
                description="Contextual feedback messages."
                preview={
                  <div className="flex flex-col gap-2">
                    <Alert>
                      <AlertTitle>Default Alert</AlertTitle>
                      <AlertDescription>This is a default alert — check it out!</AlertDescription>
                    </Alert>
                    <Alert variant="destructive">
                      <AlertTitle>Error</AlertTitle>
                      <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
                    </Alert>
                  </div>
                }
                code={`<Alert>
  <AlertTitle>Default Alert</AlertTitle>
  <AlertDescription>
    This is a default alert — check it out!
  </AlertDescription>
</Alert>
<Alert variant="destructive">
  <AlertTitle>Error</AlertTitle>
  <AlertDescription>
    Your session has expired. Please log in again.
  </AlertDescription>
</Alert>`}
              />

              <ComponentCard
                title="Progress"
                description="Display progress completion."
                preview={
                  <div className="flex flex-col gap-2 w-full">
                    <Progress value={33} className="w-full" />
                    <Progress value={66} className="w-full" />
                    <Progress value={100} className="w-full" />
                  </div>
                }
                code={`<Progress value={33} />
<Progress value={66} />
<Progress value={100} />`}
              />

              <ComponentCard
                title="Skeleton"
                description="Loading placeholder."
                preview={
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center space-x-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-[250px]" />
                        <Skeleton className="h-4 w-[200px]" />
                      </div>
                    </div>
                  </div>
                }
                code={`<div className="flex items-center space-x-4">
  <Skeleton className="h-12 w-12 rounded-full" />
  <div className="space-y-2">
    <Skeleton className="h-4 w-[250px]" />
    <Skeleton className="h-4 w-[200px]" />
  </div>
</div>`}
              />
            </div>
          </TabsContent>

          <TabsContent value="navigation" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6">Navigation</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ComponentCard
                title="Breadcrumb"
                description="Navigation aid for hierarchical paths."
                preview={
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink href="/">Home</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbLink href="/components">Components</BreadcrumbLink>
                      </BreadcrumbItem>
                      <BreadcrumbSeparator />
                      <BreadcrumbItem>
                        <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
                      </BreadcrumbItem>
                    </BreadcrumbList>
                  </Breadcrumb>
                }
                code={`<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="/components">Components</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`}
              />

              <ComponentCard
                title="Pagination"
                description="Navigate between pages of data."
                preview={
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious href="#" />
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#">1</PaginationLink>
                      </PaginationItem>
                      <PaginationItem>
                        <PaginationLink href="#" isActive>
                          2
                        </PaginationLink>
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
                }
                code={`<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#">1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>2</PaginationLink>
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
</Pagination>`}
              />

              <ComponentCard
                title="Tabs"
                description="Switch between different views."
                preview={
                  <Tabs defaultValue="account" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="account">Account</TabsTrigger>
                      <TabsTrigger value="password">Password</TabsTrigger>
                    </TabsList>
                    <TabsContent value="account">
                      <Card>
                        <CardHeader>
                          <CardTitle>Account</CardTitle>
                          <CardDescription>Make changes to your account here.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="space-y-1">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                              Email
                            </label>
                            <Input defaultValue="m@example.com" />
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button>Save changes</Button>
                        </CardFooter>
                      </Card>
                    </TabsContent>
                    <TabsContent value="password">
                      <Card>
                        <CardHeader>
                          <CardTitle>Password</CardTitle>
                          <CardDescription>Change your password here.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                          <div className="space-y-1">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                              Current password
                            </label>
                            <Input type="password" />
                          </div>
                          <div className="space-y-1">
                            <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                              New password
                            </label>
                            <Input type="password" />
                          </div>
                        </CardContent>
                        <CardFooter>
                          <Button>Save password</Button>
                        </CardFooter>
                      </Card>
                    </TabsContent>
                  </Tabs>
                }
                code={`<Tabs defaultValue="account" className="w-full">
  <TabsList className="grid w-full grid-cols-2">
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    <Card>
      <CardHeader>
        <CardTitle>Account</CardTitle>
        <CardDescription>
          Make changes to your account here.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="space-y-1">
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Email
          </label>
          <Input defaultValue="m@example.com" />
        </div>
      </CardContent>
      <CardFooter>
        <Button>Save changes</Button>
      </CardFooter>
    </Card>
  </TabsContent>
  <TabsContent value="password">
    <Card>
      <CardHeader>
        <CardTitle>Password</CardTitle>
        <CardDescription>
          Change your password here.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="space-y-1">
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            Current password
          </label>
          <Input type="password" />
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
            New password
          </label>
          <Input type="password" />
        </div>
      </CardContent>
      <CardFooter>
        <Button>Save password</Button>
      </CardFooter>
    </Card>
  </TabsContent>
</Tabs>`}
              />
            </div>
          </TabsContent>

          <TabsContent value="overlay" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6">Overlay</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <ComponentCard
                title="Dialog"
                description="Modal dialog for important content."
                preview={
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline">Open Dialog</Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Edit profile</DialogTitle>
                        <DialogDescription>
                          Make changes to your profile here. Click save when you're done.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                          <label htmlFor="name" className="text-right text-sm font-medium">
                            Name
                          </label>
                          <Input id="name" defaultValue="Pedro Duarte" className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                          <label htmlFor="username" className="text-right text-sm font-medium">
                            Username
                          </label>
                          <Input id="username" defaultValue="@peduarte" className="col-span-3" />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button type="submit">Save changes</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                }
                code={`<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Open Dialog</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-[425px]">
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>
        Make changes to your profile here. Click save when you're done.
      </DialogDescription>
    </DialogHeader>
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <label htmlFor="name" className="text-right text-sm font-medium">
          Name
        </label>
        <Input id="name" defaultValue="Pedro Duarte" className="col-span-3" />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <label htmlFor="username" className="text-right text-sm font-medium">
          Username
        </label>
        <Input id="username" defaultValue="@peduarte" className="col-span-3" />
      </div>
    </div>
    <DialogFooter>
      <Button type="submit">Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`}
              />

              <ComponentCard
                title="Tooltip"
                description="Contextual information on hover."
                preview={
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline">Hover Me</Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Add to library</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                }
                code={`<TooltipProvider>
  <Tooltip>
    <TooltipTrigger asChild>
      <Button variant="outline">Hover Me</Button>
    </TooltipTrigger>
    <TooltipContent>
      <p>Add to library</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`}
              />
            </div>
          </TabsContent>

          <TabsContent value="layout" className="space-y-4">
            <h2 className="text-2xl font-bold mt-6">Layout</h2>
            <div className="grid grid-cols-1 gap-4">
              <ComponentCard
                title="Card Grid"
                description="Responsive card grid layout."
                preview={
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <Card>
                      <CardHeader>
                        <CardTitle>Card 1</CardTitle>
                      </CardHeader>
                      <CardContent>Content</CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle>Card 2</CardTitle>
                      </CardHeader>
                      <CardContent>Content</CardContent>
                    </Card>
                    <Card>
                      <CardHeader>
                        <CardTitle>Card 3</CardTitle>
                      </CardHeader>
                      <CardContent>Content</CardContent>
                    </Card>
                  </div>
                }
                code={`<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
  <Card>
    <CardHeader>
      <CardTitle>Card 1</CardTitle>
    </CardHeader>
    <CardContent>Content</CardContent>
  </Card>
  <Card>
    <CardHeader>
      <CardTitle>Card 2</CardTitle>
    </CardHeader>
    <CardContent>Content</CardContent>
  </Card>
  <Card>
    <CardHeader>
      <CardTitle>Card 3</CardTitle>
    </CardHeader>
    <CardContent>Content</CardContent>
  </Card>
</div>`}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Component Card for displaying component examples
function ComponentCard({ title, description, preview, code, props = [] }) {
  const [showCode, setShowCode] = useState(false)
  const [showProps, setShowProps] = useState(false)

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="p-6 border rounded-md bg-muted/40 flex items-center justify-center">{preview}</div>
      </CardContent>
      <CardFooter className="flex flex-col items-start gap-2">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowCode(!showCode)}>
            {showCode ? "Hide Code" : "View Code"}
          </Button>
          {props.length > 0 && (
            <Button variant="outline" size="sm" onClick={() => setShowProps(!showProps)}>
              {showProps ? "Hide Props" : "View Props"}
            </Button>
          )}
        </div>

        {showCode && (
          <div className="w-full mt-2 p-4 rounded-md bg-muted font-mono text-sm overflow-x-auto">
            <pre>{code}</pre>
          </div>
        )}

        {showProps && props.length > 0 && (
          <div className="w-full mt-2 border rounded-md overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Prop</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Default</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {props.map((prop) => (
                  <TableRow key={prop.name}>
                    <TableCell className="font-medium">{prop.name}</TableCell>
                    <TableCell className="font-mono text-xs">{prop.type}</TableCell>
                    <TableCell>{prop.default || "-"}</TableCell>
                    <TableCell>{prop.description}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardFooter>
    </Card>
  )
}
