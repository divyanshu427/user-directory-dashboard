export default function UserCard({ user, index, onSelect }) {
  const { name, email, company, address } = user;

  const open = () => onSelect(user);

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`View full details for ${name}`}
      onClick={open}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      }}
      style={{ animationDelay: `${index * 60}ms` }}
      className="card-enter flex h-full min-w-0 cursor-pointer flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
    >
      <h2 className="text-base font-semibold text-slate-900">{name}</h2>
      <p className="mt-1 truncate text-sm text-blue-600">{email}</p>

      <dl className="mt-4 space-y-1.5 text-sm">
        <div>
          <dt className="inline font-medium text-slate-500">Company: </dt>
          <dd className="inline text-slate-700">{company.name}</dd>
        </div>
        <div>
          <dt className="inline font-medium text-slate-500">City: </dt>
          <dd className="inline text-slate-700">{address.city}</dd>
        </div>
      </dl>
    </article>
  );
}
