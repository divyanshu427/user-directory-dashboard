export default function ErrorState({ onRetry }) {
  return (
    <div
      className="mx-auto max-w-md rounded-lg border border-red-200 bg-red-50 p-6 text-center"
      role="alert"
    >
      <p className="font-medium text-red-800">Couldn’t load users</p>
      <p className="mt-1 text-sm text-red-600">
        Please check your connection and try again.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-4 rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
      >
        Try again
      </button>
    </div>
  );
}
