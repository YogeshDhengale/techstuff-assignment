"use client";

export default function ErrorDisplay({ message, details, retry }) {
  return (
    <div className="flex flex-col items-center justify-center h-full p-8">
      <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 max-w-md w-full">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <h3 className="text-red-800 font-bold text-lg mb-2">{message}</h3>
            {details && (
              <p className="text-red-600 text-sm mb-4">{details}</p>
            )}
            {retry && (
              <button
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors text-sm font-medium"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}