export default function SearchBar({ value, onChange, resultCount }) {
  return (
    <div className="mt-4">
      <label
        htmlFor="user-search"
        className="block text-sm font-medium text-slate-700"
      >
        Search users
      </label>
      <input
        id="user-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Filter by name or email…"
        autoComplete="off"
        className="mt-1 w-full max-w-md rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400"
      />
      <p className="mt-1 text-xs text-slate-500" aria-live="polite">
        {resultCount} {resultCount === 1 ? "result" : "results"}
      </p>
    </div>
  );
}
