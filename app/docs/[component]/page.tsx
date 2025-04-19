"use client"

import { useParams } from "next/navigation"
import { Copy } from "lucide-react"

import { Button } from "@/ui-components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui-components/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ui-components/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/ui-components/alert"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/ui-components/breadcrumb"
import { Navbar } from "@/layout/navbar"
import { Sidebar } from "@/layout/sidebar"
import { useMobile } from "@/hooks/use-mobile"

// Component documentation data
const componentDocs = {
  button: {
    title: "Button",
    description: "Displays a button or a component that looks like a button.",
    usage: `import { Button } from "@/ui-components/button"

export function Example() {
  return <Button>Click me</Button>
}`,
    props: [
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
      { name: "asChild", type: "boolean", default: "false", description: "Whether to render as a child component" },
    ],
    examples: [
      {
        title: "Button Variants",
        code: `<Button variant="default">Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>`,
      },
      {
        title: "Button Sizes",
        code: `<Button size="default">Default</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon"><PlusIcon className="h-4 w-4" /></Button>`,
      },
      {
        title: "With Icon",
        code: `<Button>
  <MailIcon className="mr-2 h-4 w-4" /> Login with Email
</Button>`,
      },
    ],
  },
  card: {
    title: "Card",
    description: "Displays a card with header, content, and footer.",
    usage: `import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/ui-components/card"

export function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>Card Description</CardDescription>
      </CardHeader>
      <CardContent>
        <p>Card Content</p>
      </CardContent>
      <CardFooter>
        <p>Card Footer</p>
      </CardFooter>
    </Card>
  )
}`,
    props: [{ name: "className", type: "string", default: "", description: "Additional CSS classes to apply" }],
    examples: [
      {
        title: "Simple Card",
        code: `<Card>
  <CardHeader>
    <CardTitle>Create project</CardTitle>
    <CardDescription>Deploy your new project in one-click.</CardDescription>
  </CardHeader>
  <CardContent>
    <form>
      <div className="grid w-full items-center gap-4">
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Name of your project" />
        </div>
        <div className="flex flex-col space-y-1.5">
          <Label htmlFor="framework">Framework</Label>
          <Select>
            <SelectTrigger id="framework">
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent position="popper">
              <SelectItem value="next">Next.js</SelectItem>
              <SelectItem value="sveltekit">SvelteKit</SelectItem>
              <SelectItem value="astro">Astro</SelectItem>
              <SelectItem value="nuxt">Nuxt.js</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </form>
  </CardContent>
  <CardFooter className="flex justify-between">
    <Button variant="outline">Cancel</Button>
    <Button>Deploy</Button>
  </CardFooter>
</Card>`,
      },
    ],
  },
  input: {
    title: "Input",
    description: "Displays a form input field.",
    usage: `import { Input } from "@/ui-components/input"

export function Example() {
  return <Input placeholder="Enter your name" />
}`,
    props: [
      { name: "type", type: "string", default: "text", description: "HTML input type" },
      { name: "disabled", type: "boolean", default: "false", description: "Whether the input is disabled" },
      { name: "placeholder", type: "string", description: "Placeholder text" },
    ],
    examples: [
      {
        title: "Basic Input",
        code: `<Input placeholder="Enter your name" />`,
      },
      {
        title: "Disabled Input",
        code: `<Input placeholder="Enter your name" disabled />`,
      },
      {
        title: "With Label",
        code: `<div className="grid w-full max-w-sm items-center gap-1.5">
  <Label htmlFor="email">Email</Label>
  <Input type="email" id="email" placeholder="Email" />
</div>`,
      },
      {
        title: "With Icon",
        code: `<div className="relative">
  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
  <Input type="search" placeholder="Search..." className="pl-8" />
</div>`,
      },
    ],
  },
  // Add more component documentation as needed
}

export default function ComponentDocPage() {
  const params = useParams()
  const componentName = params.component as string
  const isMobile = useMobile()

  const componentData = componentDocs[componentName] || {
    title: "Component Not Found",
    description: "The requested component documentation is not available.",
    usage: "",
    props: [],
    examples: [],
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
            <Breadcrumb className="mb-6">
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
                  <BreadcrumbPage>{componentData.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="flex flex-col space-y-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{componentData.title}</h1>
                <p className="text-muted-foreground mt-2">{componentData.description}</p>
              </div>

              <Tabs defaultValue="usage" className="w-full">
                <TabsList className="w-full md:w-auto">
                  <TabsTrigger value="usage">Usage</TabsTrigger>
                  <TabsTrigger value="props">Props</TabsTrigger>
                  <TabsTrigger value="examples">Examples</TabsTrigger>
                </TabsList>

                <TabsContent value="usage" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Usage</CardTitle>
                      <CardDescription>How to import and use the {componentData.title} component.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="relative">
                        <pre className="p-4 rounded-md bg-muted font-mono text-sm overflow-x-auto">
                          {componentData.usage}
                        </pre>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute right-2 top-2"
                          onClick={() => navigator.clipboard.writeText(componentData.usage)}
                        >
                          <Copy className="h-4 w-4" />
                          <span className="sr-only">Copy code</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="props" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Props</CardTitle>
                      <CardDescription>
                        The properties you can pass to the {componentData.title} component.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      {componentData.props.length === 0 ? (
                        <Alert>
                          <AlertTitle>No props</AlertTitle>
                          <AlertDescription>This component doesn't have any documented props.</AlertDescription>
                        </Alert>
                      ) : (
                        <div className="border rounded-md overflow-hidden">
                          <table className="w-full">
                            <thead>
                              <tr className="border-b bg-muted/50">
                                <th className="text-left p-2 font-medium">Name</th>
                                <th className="text-left p-2 font-medium">Type</th>
                                <th className="text-left p-2 font-medium">Default</th>
                                <th className="text-left p-2 font-medium">Description</th>
                              </tr>
                            </thead>
                            <tbody>
                              {componentData.props.map((prop, index) => (
                                <tr key={index} className="border-b">
                                  <td className="p-2 font-mono text-sm">{prop.name}</td>
                                  <td className="p-2 font-mono text-xs">{prop.type}</td>
                                  <td className="p-2 font-mono text-xs">{prop.default || "-"}</td>
                                  <td className="p-2 text-sm">{prop.description}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="examples" className="space-y-4">
                  {componentData.examples.length === 0 ? (
                    <Alert>
                      <AlertTitle>No examples</AlertTitle>
                      <AlertDescription>This component doesn't have any documented examples.</AlertDescription>
                    </Alert>
                  ) : (
                    componentData.examples.map((example, index) => (
                      <Card key={index}>
                        <CardHeader>
                          <CardTitle>{example.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="relative">
                            <pre className="p-4 rounded-md bg-muted font-mono text-sm overflow-x-auto">
                              {example.code}
                            </pre>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="absolute right-2 top-2"
                              onClick={() => navigator.clipboard.writeText(example.code)}
                            >
                              <Copy className="h-4 w-4" />
                              <span className="sr-only">Copy code</span>
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
