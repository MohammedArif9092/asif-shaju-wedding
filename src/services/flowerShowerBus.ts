export type FlowerShowerType =
  | 'gate-open'
  | 'section-enter'
  | 'scratch-flutter'
  | 'heart-reveal';

export interface FlowerShowerEvent {
  type: FlowerShowerType;
  origin?: { x: number; y: number };
}

type FlowerShowerListener = (event: FlowerShowerEvent) => void;

const listeners = new Set<FlowerShowerListener>();

export function triggerFlowerShower(event: FlowerShowerEvent): void {
  listeners.forEach((listener) => {
    listener(event);
  });
}

export function subscribeFlowerShower(listener: FlowerShowerListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
