import type { CapabilityItem } from '../data/site';
import { CapabilityArt } from './CapabilityArt';

export interface WireframeSlotProps {
  id: CapabilityItem['id'];
  alt: string;
}

export function WireframeSlot({ id, alt }: WireframeSlotProps) {
  return (
    <div className="mb-3 flex h-20 w-full items-center justify-center sm:mb-4 sm:h-28">
      <CapabilityArt id={id} alt={alt} />
    </div>
  );
}
