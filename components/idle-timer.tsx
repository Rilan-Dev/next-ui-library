"use client"
import { useIdleTimer } from "@/services/idle.service"

export function IdleTimer() {
  const { showWarning, countdown, resetTimer, logout } = useIdleTimer()

  if (!showWarning) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-xl font-bold mb-4">Session Timeout Warning</h2>
        <p className="mb-4">
          Your session is about to expire due to inactivity. You will be logged out in {countdown} seconds.
        </p>
        <div className="flex justify-end space-x-4">
          <button onClick={logout} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
            Logout
          </button>
          <button onClick={resetTimer} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
            Stay Logged In
          </button>
        </div>
      </div>
    </div>
  )
}
