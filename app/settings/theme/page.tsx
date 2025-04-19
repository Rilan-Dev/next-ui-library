"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import { Check } from "lucide-react"

import { themes, type ThemeOption } from "@/lib/themes"
import { cn } from "@/lib/utils"
import { Button } from "@/ui-components/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/ui-components/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ui-components/tabs"
import { Navbar } from "@/layout/navbar"
import { Sidebar } from "@/layout/sidebar"
import { useMobile } from "@/hooks/use-mobile"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/ui-components/breadcrumb"
import { GradientShowcase } from "@/components/gradient-showcase"

export default function ThemeSettingsPage() {
  const { theme, setTheme } = useTheme()
  const isMobile = useMobile()
  const [activeTab, setActiveTab] = useState("themes")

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
                  <BreadcrumbLink href="/settings">Settings</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Theme</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="flex flex-col space-y-8">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">Theme Settings</h1>
                <p className="text-muted-foreground mt-2">
                  Customize the appearance of your application by choosing from our professionally designed themes.
                </p>
              </div>

              <Tabs defaultValue="themes" onValueChange={setActiveTab} className="w-full">
                <TabsList className="w-full md:w-auto">
                  <TabsTrigger value="themes">Themes</TabsTrigger>
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                  <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>

                <TabsContent value="themes" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                    {themes.map((t) => (
                      <ThemeCard key={t.id} theme={t} isActive={theme === t.id} onClick={() => setTheme(t.id)} />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="preview" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Theme Preview</CardTitle>
                      <CardDescription>
                        Preview how your current theme looks with different UI components.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ThemePreview />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Gradient Effects</CardTitle>
                      <CardDescription>Preview gradient effects available in selected themes.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <GradientShowcase />
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="advanced" className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Advanced Theme Settings</CardTitle>
                      <CardDescription>Fine-tune your theme with advanced customization options.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-lg font-medium mb-2">Theme Transitions</h3>
                          <div className="flex items-center gap-4">
                            <Button variant="outline" size="sm">
                              Instant Transition
                            </Button>
                            <Button variant="outline" size="sm">
                              Smooth Transition
                            </Button>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-medium mb-2">Font Settings</h3>
                          <div className="flex items-center gap-4">
                            <Button variant="outline" size="sm">
                              Default Font
                            </Button>
                            <Button variant="outline" size="sm">
                              Sans Serif
                            </Button>
                            <Button variant="outline" size="sm">
                              Serif
                            </Button>
                            <Button variant="outline" size="sm">
                              Monospace
                            </Button>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-lg font-medium mb-2">Border Radius</h3>
                          <div className="flex items-center gap-4">
                            <Button variant="outline" size="sm">
                              Default
                            </Button>
                            <Button variant="outline" size="sm">
                              Rounded
                            </Button>
                            <Button variant="outline" size="sm">
                              Square
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

interface ThemeCardProps {
  theme: ThemeOption
  isActive: boolean
  onClick: () => void
}

function ThemeCard({ theme, isActive, onClick }: ThemeCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-lg border p-2 cursor-pointer transition-all hover:scale-105",
        isActive && "ring-2 ring-primary",
      )}
      onClick={onClick}
    >
      <div className="flex flex-col gap-2">
        <div className="h-28 rounded-md" style={{ backgroundColor: theme.backgroundPreview }}>
          <div className="flex flex-col gap-2 p-2">
            <div className="h-8 w-full rounded-md" style={{ backgroundColor: theme.cardPreview }}></div>
            <div className="flex gap-2">
              <div className="h-12 w-1/3 rounded-md" style={{ backgroundColor: theme.cardPreview }}></div>
              <div className="h-12 w-1/3 rounded-md" style={{ backgroundColor: theme.cardPreview }}></div>
              <div className="h-12 w-1/3 rounded-md" style={{ backgroundColor: theme.cardPreview }}></div>
            </div>
          </div>
        </div>
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-medium">{theme.name}</h3>
            <p className="text-xs text-muted-foreground">{theme.description}</p>
          </div>
          <div className="flex gap-1">
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: theme.primaryColor }}></div>
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: theme.accentColor }}></div>
          </div>
        </div>
      </div>
      {isActive && (
        <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-1">
          <Check className="h-4 w-4" />
        </div>
      )}
    </div>
  )
}

function ThemePreview() {
  const { theme } = useTheme()
  const currentTheme = themes.find((t) => t.id === theme) || themes[0]

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-medium">Current Theme: {currentTheme.name}</h3>
        <p className="text-muted-foreground">{currentTheme.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h4 className="text-sm font-medium mb-4">Color Palette</h4>
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md" style={{ backgroundColor: currentTheme.primaryColor }}></div>
              <span>Primary</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md" style={{ backgroundColor: currentTheme.secondaryColor }}></div>
              <span>Secondary</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md" style={{ backgroundColor: currentTheme.accentColor }}></div>
              <span>Accent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-md" style={{ backgroundColor: currentTheme.backgroundPreview }}></div>
              <span>Background</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-4">UI Elements Preview</h4>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button>Primary Button</Button>
              <Button variant="outline">Outline Button</Button>
              <Button variant="secondary">Secondary Button</Button>
            </div>
            <div className="flex gap-2">
              <Button variant="destructive">Destructive</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
            <div className="h-10 w-full rounded-md bg-muted flex items-center px-3">Input field</div>
            <div className="h-24 w-full rounded-md border bg-card p-4">
              Card element with some content inside to demonstrate how it looks with the current theme applied.
            </div>
          </div>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-medium mb-4">Typography</h4>
        <div className="space-y-4">
          <div className="text-3xl font-bold">Heading 1</div>
          <div className="text-2xl font-bold">Heading 2</div>
          <div className="text-xl font-semibold">Heading 3</div>
          <div className="text-lg font-medium">Heading 4</div>
          <p>
            Regular paragraph text. The quick brown fox jumps over the lazy dog. This is a sample paragraph to
            demonstrate how body text appears with the current theme.
          </p>
          <p className="text-sm text-muted-foreground">
            Small muted text for captions and hints. This style is commonly used for secondary information.
          </p>
          <div className="flex gap-2">
            <span className="text-destructive">Error text</span>
            <span className="text-primary">Primary text</span>
            <span className="text-secondary-foreground">Secondary text</span>
          </div>
        </div>
      </div>
    </div>
  )
}
