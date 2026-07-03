import { useCallback, useRef } from "react";

export function useScrollDepthTracking({
  thresholds = [50, 90],
  onThresholdCross,
}) {
  const prevScrollPercent = useRef(0);

  const handleScroll = useCallback(
    (event) => {
      const { contentOffset, contentSize, layoutMeasurement } =
        event.nativeEvent;

      const scrollY = contentOffset.y;
      const visibleHeight = layoutMeasurement.height;
      const totalHeight = contentSize.height;

      if (!totalHeight || totalHeight <= visibleHeight) {
        return;
      }

      const currentPercent = ((scrollY + visibleHeight) / totalHeight) * 100;
      const prevPercent = prevScrollPercent.current;

      const direction =
        currentPercent > prevPercent
          ? "down"
          : currentPercent < prevPercent
          ? "up"
          : null;

      if (direction) {
        thresholds.forEach((threshold) => {
          const crossedDown =
            prevPercent < threshold && currentPercent >= threshold;
          const crossedUp =
            prevPercent >= threshold && currentPercent < threshold;

          if (crossedDown) {
            onThresholdCross?.({ depth: threshold, direction: "down" });
          }

          if (crossedUp) {
            onThresholdCross?.({ depth: threshold, direction: "up" });
          }
        });
      }

      prevScrollPercent.current = currentPercent;
    },
    [thresholds, onThresholdCross],
  );

  return { handleScroll };
}
