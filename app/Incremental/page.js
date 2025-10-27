export const revalidate = 10;

export default async function IncrementalPage() {
  const res = await fetch(
    "https://68ff5a88e02b16d1753d92f7.mockapi.io/api/v1/users",
    {
      next: { revalidate: 10 },
    }
  );
  const users = await res.json();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">
        Incremental Static Regeneration
      </h1>
      <ul className="space-y-2">
        {users.map((user) => (
          <li
            key={user.id}
            className="border p-2 rounded bg-gray-100 hover:bg-gray-200"
          >
            {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
