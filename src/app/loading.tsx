// app/loading.tsx
export default function Loading() {
  return (
    <div className="min-h-screen bg-black p-8">
      <div className="flex gap-6">
        {/* Simple loading indicator */}
        <div className="flex-1">
          <div className="h-10 w-64 bg-white/10 rounded-2xl animate-pulse mb-8" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            <div className="col-span-2 xl:col-span-2 xl:row-span-2 h-[420px] bg-zinc-900 rounded-3xl animate-pulse" />
            
            {[1,2,3].map(i => (
              <div key={i} className="h-[220px] bg-zinc-900 rounded-3xl animate-pulse" />
            ))}
            
            <div className="col-span-2 xl:col-span-2 h-[220px] bg-zinc-900 rounded-3xl animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}