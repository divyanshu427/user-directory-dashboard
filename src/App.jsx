import { useMemo, useState } from "react";
import { Container } from "react-bootstrap";
import { useUsers } from "./hooks/useUsers";
import SearchBar from "./components/SearchBar";
import UserGrid from "./components/UserGrid";
import EmptyState from "./components/EmptyState";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";
import UserDetailModal from "./components/UserDetailModal";

export default function App() {
  const { users, loading, error, retry } = useUsers();
  const [query, setQuery] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return users;
    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term),
    );
  }, [users, query]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <Container className="py-6">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            User Directory
          </h1>
          <SearchBar
            value={query}
            onChange={setQuery}
            resultCount={filteredUsers.length}
          />
        </Container>
      </header>

      <main>
        <Container className="py-8">
          <section aria-label="User results">
            {loading && <LoadingState />}

            {!loading && error && <ErrorState onRetry={retry} />}

            {!loading && !error && filteredUsers.length > 0 && (
              <UserGrid users={filteredUsers} onSelect={setSelectedUser} />
            )}

            {!loading && !error && filteredUsers.length === 0 && (
              <EmptyState query={query.trim()} />
            )}

          </section>
        </Container>
      </main>

      <UserDetailModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  );
}
