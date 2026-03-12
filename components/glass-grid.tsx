import { GlassItem } from "@/components/glass-item";

type GlassGridProps = {
  glasses: boolean[];
  onToggle: (index: number) => void;
};

export function GlassGrid({ glasses, onToggle }: GlassGridProps) {
  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-4">
      {glasses.map((active, index) => (
        <GlassItem key={index} active={active} index={index} onToggle={onToggle} />
      ))}
    </div>
  );
}
