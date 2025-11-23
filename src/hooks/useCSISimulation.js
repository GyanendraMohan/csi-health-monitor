import { useState, useEffect, useCallback } from 'react';
import { 
  generateRandomArray, 
  generateRandomInt, 
  generatePhaseArray,
  generateActivity,
  generateSleepStage,
  generateAnomalyScore,
  POSTURES
} from '../utils/dataGenerators';

const useCSISimulation = (intervalMs = 1500) => {
  const [currentData, setCurrentData] = useState(null);
  const [history, setHistory] = useState([]);
  const [isFallDetected, setIsFallDetected] = useState(false);

  // Manual trigger for fall detection demo
  const triggerFall = useCallback(() => {
    setIsFallDetected(true);
    setTimeout(() => setIsFallDetected(false), 5000); // Reset after 5s
  }, []);

  useEffect(() => {
    const generateData = () => {
      const activity = generateActivity();
      const isSleeping = activity === 'Lying Down';
      
      // Simulate fall randomly (very rare) or if manually triggered
      const randomFall = Math.random() < 0.005; // 0.5% chance
      const fallEvent = isFallDetected || randomFall;
      
      if (randomFall) {
        setIsFallDetected(true);
        setTimeout(() => setIsFallDetected(false), 5000);
      }

      const newData = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        amplitude: generateRandomArray(30, fallEvent ? 80 : 0, fallEvent ? 100 : 60), // Spike on fall
        phase: generatePhaseArray(30),
        breathingRate: generateRandomInt(12, 20),
        heartRate: generateRandomInt(60, 100),
        motion: activity !== 'Sitting' && activity !== 'Lying Down',
        activity: fallEvent ? 'Falling' : activity,
        occupancy: generateRandomInt(0, 3),
        sleep: {
          stage: isSleeping ? generateSleepStage() : null,
          posture: isSleeping ? POSTURES[generateRandomInt(0, 3)] : null,
          hrv: generateRandomInt(20, 100), // Heart Rate Variability
        },
        anomalyScore: fallEvent ? 0.95 : generateAnomalyScore(),
        isFall: fallEvent
      };

      setCurrentData(newData);
      setHistory((prev) => [newData, ...prev].slice(0, 50)); // Keep last 50 records
    };

    // Initial run
    generateData();

    const interval = setInterval(generateData, intervalMs);
    return () => clearInterval(interval);
  }, [intervalMs, isFallDetected]);

  return { currentData, history, triggerFall, isFallDetected };
};

export default useCSISimulation;
