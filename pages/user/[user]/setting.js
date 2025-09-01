import { useRouter } from "next/router";

export default function Dashboard() {
  const { query } = useRouter();
  
  // Extract a specific query parameter (e.g., 'id') or use a fallback
  const param = query.id || "default"; // Replace 'id' with the actual query parameter you expect

  return (
    <>
      <h1>This is setting page for {param}</h1>
    </>
  );
}