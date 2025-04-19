"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/ui-components/card"

export function ThemeSwitcherGuide() {
  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>How to Change the Theme</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="border rounded-lg p-4 bg-muted/20">
          <p className="mb-4">The theme switcher is located in the top-right corner of the navigation bar:</p>

          <div className="flex items-center justify-center mb-4 relative h-16 border rounded bg-background">
            <div className="absolute right-4 flex items-center gap-2">
              <div className="w-10 h-10 rounded-md border flex items-center justify-center bg-background">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-foreground"
                >
                  <path
                    d="M12 3C10.8065 3 9.66193 3.43458 8.81802 4.22215C7.97411 5.00972 7.49997 6.08435 7.49997 7.2C7.49997 8.31565 7.97411 9.39028 8.81802 10.1779C9.66193 10.9654 10.8065 11.4 12 11.4C13.1935 11.4 14.338 10.9654 15.182 10.1779C16.0259 9.39028 16.5 8.31565 16.5 7.2C16.5 6.08435 16.0259 5.00972 15.182 4.22215C14.338 3.43458 13.1935 3 12 3ZM12 12.6C7.44997 12.6 3.74997 14.37 3.74997 16.5V18.9C3.74997 19.1652 3.8685 19.4196 4.07916 19.6071C4.28982 19.7946 4.57171 19.9 4.86747 19.9H19.1325C19.4282 19.9 19.7101 19.7946 19.9208 19.6071C20.1314 19.4196 20.25 19.1652 20.25 18.9V16.5C20.25 14.37 16.55 12.6 12 12.6Z"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <div className="w-10 h-10 rounded-md border flex items-center justify-center bg-background relative">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-foreground"
                >
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4C16.42 4 20 7.58 20 12C20 16.42 16.42 20 12 20Z"
                    fill="currentColor"
                  />
                  <path
                    d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z"
                    fill="currentColor"
                  />
                </svg>
                <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                  ←
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black text-white px-2 py-1 rounded text-xs whitespace-nowrap">
                  Theme Switcher
                </div>
              </div>

              <div className="w-10 h-10 rounded-md border flex items-center justify-center bg-background">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-foreground"
                >
                  <path d="M3 5H21V7H3V5ZM3 11H21V13H3V11ZM3 17H21V19H3V17Z" fill="currentColor" />
                </svg>
              </div>

              <div className="ml-2 px-4 h-9 rounded-md border flex items-center justify-center bg-background">
                <span className="text-sm font-medium">Sign In</span>
              </div>
            </div>
          </div>

          <ol className="list-decimal pl-6 space-y-2">
            <li>
              Click on the <strong>palette icon</strong> in the top-right corner
            </li>
            <li>A dropdown menu will appear with theme options</li>
            <li>Select any theme from the list to apply it</li>
            <li>You can also click "Customize themes..." to see more options</li>
          </ol>
        </div>

        <div className="border rounded-lg p-4 bg-muted/20">
          <p className="mb-4">Alternatively, you can access the full theme settings page:</p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Click on "Settings" in the navigation menu</li>
            <li>Select "Theme" from the settings sidebar</li>
            <li>You'll see all available themes with previews</li>
          </ol>
        </div>

        <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
          <p className="text-sm">
            <strong>Tip:</strong> If you don't see the theme switcher icon, try refreshing the page or checking if
            you're on a mobile device where the navigation might be collapsed.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
