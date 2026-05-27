import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
}

export default function GlassCard({
  children,
  className,
}: Props) {
  return (
    <article
      className={cn(
        `
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        backdrop-blur-2xl
        transition-all
        duration-300
        hover:border-cyan-400/30
        `,
        className
      )}
    >
      <div
        className="
        absolute inset-0
        opacity-0
        group-hover:opacity-100
        transition-opacity
        duration-500
        bg-gradient-to-br
        from-cyan-500/10
        to-blue-500/10
      "
      />

      <div
        className="
        absolute
        inset-[1px]
        rounded-3xl
        bg-[#0B1120]/90
      "
      />

      <div className="relative z-10 h-full">
        {children}
      </div>
    </article>
  );
}