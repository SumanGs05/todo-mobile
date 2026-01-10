import { useRef, useCallback } from 'react';

const DOUBLE_TAP_DELAY = 300;

export const useDoubleTap = (onDoubleTap) => {
  const lastTapRef = useRef(0);

  const handleTap = useCallback(() => {
    const now = Date.now();
    const timeSinceLastTap = now - lastTapRef.current;

    if (timeSinceLastTap < DOUBLE_TAP_DELAY && timeSinceLastTap > 0) {
      lastTapRef.current = 0;
      onDoubleTap();
    } else {
      lastTapRef.current = now;
    }
  }, [onDoubleTap]);

  return handleTap;
};

export default useDoubleTap;

