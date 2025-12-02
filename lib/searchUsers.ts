import { users } from "./mock-data";

export async function searchUsers(query: string, page: number, limit=5) {
  const filtered = query ? users.filter((user) => user.username.toLowerCase().includes(query.toLowerCase())) : users;
  const totalPages = Math.ceil(filtered.length / limit);
  const start = (page - 1) * limit;
  const pageItems = filtered.slice(start, start + limit);

  return {
    results: pageItems,
    totalPages,
  };
}