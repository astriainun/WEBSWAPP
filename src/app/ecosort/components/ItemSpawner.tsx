import { useState, useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { getItemsForLevel, TrashItem } from '../data/items';
import DraggableItem from './DraggableItem';

export default function ItemSpawner() {
  const { level, lives } = useGameStore();
  const [queue, setQueue] = useState<TrashItem[]>([]);
  const [currentItem, setCurrentItem] = useState<TrashItem | null>(null);

  useEffect(() => {
    // start next level
    const items = getItemsForLevel(level, 5 + level * 2);
    setQueue(items);
    setCurrentItem(items[0]);
  }, [level]);

  const handleSorted = (item: TrashItem, isCorrect: boolean) => {
    const nextQueue = queue.slice(1);
    setQueue(nextQueue);
    if (nextQueue.length > 0) {
      setTimeout(() => setCurrentItem(nextQueue[0]), 500);
    } else {
      // Level complete
      setCurrentItem(null);
      setTimeout(() => useGameStore.getState().setLevel(level + 1), 1000);
    }
  };

  if (!currentItem || lives <= 0) return null;

  return <DraggableItem key={currentItem.id + queue.length} item={currentItem} onSorted={handleSorted} />;
}
