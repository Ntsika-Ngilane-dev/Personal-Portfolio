import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const messages = await prisma.message.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <section className="py-16">
      <h1 className="text-2xl font-semibold">Inbox</h1>
      <div className="mt-6 grid gap-4">
        {messages.length === 0 && <p className="text-white/60">No messages yet.</p>}
        {messages.map(m => (
          <div key={m.id} className="card">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold">{m.subject}</h3>
                <p className="text-white/70 text-sm">From {m.name} — {m.email}</p>
              </div>
              <span className="badge">{m.createdAt.toLocaleString()}</span>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-white/80">{m.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
