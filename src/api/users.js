const USERS_ENDPOINT = "https://jsonplaceholder.typicode.com/users";

export async function fetchUsers(signal) {
  const response = await fetch(USERS_ENDPOINT, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch users (HTTP ${response.status})`);
  }

  return response.json();
}
