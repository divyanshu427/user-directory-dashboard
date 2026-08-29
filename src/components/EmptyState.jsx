export default function EmptyState({ query }) {
  return (
    <div className="py-16 text-center">
      <p className="text-sm font-medium text-slate-700">No users found</p>
      <p className="mt-1 text-sm text-slate-500">
        Nothing matches &ldquo;{query}&rdquo;. Try a different name or email.
      </p>
    </div>
  );
}
