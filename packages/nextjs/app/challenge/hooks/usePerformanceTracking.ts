import { useState } from "react";

interface PerformanceMetrics {
  startTime: number | null;
  endTime: number | null;
  duration: number | null;
}

function usePerformanceTracking(): {
  metrics: PerformanceMetrics;
  startTracking: () => void;
  endTracking: () => void;
  resetTracking: () => void;
} {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    startTime: null,
    endTime: null,
    duration: null,
  });

  const startTracking = () => {
    setMetrics(prev => ({
      ...prev,
      startTime: Date.now(),
      endTime: null,
      duration: null,
    }));
  };

  const endTracking = () => {
    setMetrics(prev => {
      if (prev.startTime) {
        const endTime = Date.now();
        return {
          startTime: prev.startTime,
          endTime,
          duration: endTime - prev.startTime,
        };
      }
      return prev;
    });
  };

  const resetTracking = () => {
    setMetrics({
      startTime: null,
      endTime: null,
      duration: null,
    });
  };

  return { metrics, startTracking, endTracking, resetTracking };
}

export default usePerformanceTracking;
