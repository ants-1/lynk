import UserCard from "./UserCard";
import { searchUsers } from "@/lib/searchUsers";

export default async function SearchList({
  query,
  page,
}: {
  query: string;
  page: number;
}) {
  const { results } = await searchUsers(query, page);

  if (results.length === 0)
    return <p className="mt-6 text-center text-gray-500">No users found.</p>;

  return (
    <div className="mt-6 grid gap-4">
      {results.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
