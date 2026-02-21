import { useState, useRef } from "react";

interface UseSwipeCardsOptions {
  totalCards: number;
  onAddCard: () => void;
}

export function useSwipeCards({ totalCards, onAddCard }: UseSwipeCardsOptions) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const touchEnd = useRef<number | null>(null);
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    touchEnd.current = null;
    touchStart.current = e.targetTouches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchEnd.current = e.targetTouches[0].clientX;
  };

  const onTouchEnd = () => {
    if (!touchStart.current || !touchEnd.current) return;
    const distance = touchStart.current - touchEnd.current;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      // Swipe left → next card or add new
      if (activeIndex >= totalCards - 1) {
        onAddCard();
        // activeIndex will update via useEffect when totalCards changes
        setActiveIndex(totalCards); // new card index
      } else {
        setActiveIndex((prev) => Math.min(prev + 1, totalCards - 1));
      }
    } else if (isRightSwipe) {
      // Swipe right → previous card
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    }

    touchStart.current = null;
    touchEnd.current = null;
  };

  // Clamp activeIndex if cards were removed
  const clampedIndex = Math.min(activeIndex, Math.max(totalCards - 1, 0));
  if (clampedIndex !== activeIndex) {
    setActiveIndex(clampedIndex);
  }

  return {
    activeIndex: clampedIndex,
    setActiveIndex,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    isFirst: clampedIndex === 0,
    isLast: clampedIndex >= totalCards - 1,
  };
}
