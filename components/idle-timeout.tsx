"use client"
import { useIdle } from "@/services/idle.service"

export default function IdleTimeout() {
  const idle = useIdle()

  return (
    <>
      {idle.showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-md w-full">
            <h2 className="text-xl font-bold mb-4 dark:text-white">Session Timeout Warning</h2>
            <p className="mb-4 dark:text-gray-300">{idle.idleState}</p>
            {idle.countdown > 0 && (
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-4">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: `${(idle.countdown / 90) * 100}%` }}
                ></div>
              </div>
            )}
            <div className="flex justify-end space-x-4">
              <button
                onClick={idle.logout}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
              <button
                onClick={idle.continueSession}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
              >
                Continue Session
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
