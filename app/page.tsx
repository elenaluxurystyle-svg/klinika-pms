export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="text-center space-y-4">
        <span className="inline-block text-xs font-semibold tracking-[0.3em] text-zinc-500 uppercase">
          Sistema de Gestión Médica
        </span>
        <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
          Klinika: Entorno Inicializado.
          <br />
          <span className="text-zinc-400">Listo para dominar el mercado.</span>
        </h1>
        <div className="mx-auto mt-6 h-px w-16 bg-zinc-700" />
        <p className="text-sm text-zinc-600">
          Next.js 15 · TypeScript · Tailwind · shadcn/ui · Supabase · Zod
        </p>
      </div>
    </main>
  );
}
