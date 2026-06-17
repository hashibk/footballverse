import { GlassCard } from "@/components/ui/glass-card";

export function EmptyApiState({ title, message }: { title: string; message: string }) {
  return (
    <GlassCard className="p-6">
      <h2 className="text-xl font-black text-white">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-white/58">{message}</p>
    </GlassCard>
  );
}
