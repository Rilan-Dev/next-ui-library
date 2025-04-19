"use client"

import * as React from "react"
import { Check, Palette } from "lucide-react"
import { useTheme } from "next-themes"

import { themes, type ThemeOption } from "@/lib/themes"
import { cn } from "@/lib/utils"
import { Button } from "@/ui-components/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/ui-components/dropdown-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/ui-components/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/ui-components/tabs"

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon">
            <Palette className="h-[1.2rem] w-[1.2rem]" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {themes.map((t) => {
            const isGradientTheme = t.id === "royal-blue" || t.id === "sky-blue-dark"

            return (
              <DropdownMenuItem key={t.id} onClick={() => setTheme(t.id)} className={cn(theme === t.id && "bg-accent")}>
                <div className="flex items-center gap-2">
                  {isGradientTheme ? (
                    <div className="h-4 w-4 rounded-full border overflow-hidden">
                      <div
                        className={cn(
                          "w-full h-full",
                          t.id === "royal-blue" && "bg-gradient-to-br from-[#1976d2] to-[#82B1FF]",
                          t.id === "sky-blue-dark" && "bg-gradient-to-br from-[#90CAF9] to-[#82B1FF]",
                        )}
                      />
                    </div>
                  ) : (
                    <div className="h-4 w-4 rounded-full border" style={{ backgroundColor: t.primaryColor }} />
                  )}
                  <span className="flex items-center">
                    {t.name}
                    {isGradientTheme && (
                      <span className="ml-1 text-[10px] bg-yellow-100 text-yellow-800 px-1 rounded">Gradient</span>
                    )}
                  </span>
                  {theme === t.id && <Check className="ml-2 h-4 w-4" />}
                </div>
              </DropdownMenuItem>
            )
          })}
          <DropdownMenuItem onClick={() => setOpen(true)}>Customize themes...</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <ThemeCustomizer open={open} onOpenChange={setOpen} />
    </>
  )
}

interface ThemeCustomizerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

function ThemeCustomizer({ open, onOpenChange }: ThemeCustomizerProps) {
  const { theme, setTheme } = useTheme()
  const [activeTab, setActiveTab] = React.useState("browse")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[900px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Customize Theme</DialogTitle>
          <DialogDescription>Choose from our professionally designed themes or customize your own.</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="browse" onValueChange={setActiveTab} className="mt-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="browse">Browse Themes</TabsTrigger>
            <TabsTrigger value="preview">Preview Current Theme</TabsTrigger>
          </TabsList>

          <TabsContent value="browse" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {themes.map((t) => (
                <ThemeCard key={t.id} theme={t} isActive={theme === t.id} onClick={() => setTheme(t.id)} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="preview" className="mt-4">
            <ThemePreview />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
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
    <div className="space-y-4">
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-medium">Current Theme: {currentTheme.name}</h3>
        <p className="text-muted-foreground">{currentTheme.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h4 className="text-sm font-medium mb-2">Color Palette</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md" style={{ backgroundColor: currentTheme.primaryColor }}></div>
              <span>Primary</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md" style={{ backgroundColor: currentTheme.secondaryColor }}></div>
              <span>Secondary</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md" style={{ backgroundColor: currentTheme.accentColor }}></div>
              <span>Accent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-md" style={{ backgroundColor: currentTheme.backgroundPreview }}></div>
              <span>Background</span>
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium mb-2">UI Elements Preview</h4>
          <div className="space-y-2 p-4 rounded-md border">
            <div className="flex gap-2">
              <Button size="sm">Primary Button</Button>
              <Button size="sm" variant="outline">
                Outline Button
              </Button>
            </div>
            <div className="h-8 w-full rounded-md bg-muted flex items-center px-3 text-sm">Input field</div>
            <div className="h-12 w-full rounded-md border bg-card p-2 text-sm">Card element</div>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h4 className="text-sm font-medium mb-2">Typography</h4>
        <div className="space-y-2">
          <div className="text-2xl font-bold">Heading 2</div>
          <div className="text-xl font-semibold">Heading 3</div>
          <div className="text-lg font-medium">Heading 4</div>
          <p>Regular paragraph text. The quick brown fox jumps over the lazy dog.</p>
          <p className="text-sm text-muted-foreground">Small muted text for captions and hints.</p>
        </div>
      </div>
    </div>
  )
}
