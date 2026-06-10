import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface MissionData {
  energy: number;
  comms: number;
  orbitalStability: number;
  sensorsStatus: string;
}

interface MissionContextType {
  missionData: MissionData;
  updateMissionData: (newData: Partial<MissionData>) => Promise<void>;
  alerts: string[];
}

const defaultData: MissionData = {
  energy: 100,
  comms: 100,
  orbitalStability: 100,
  sensorsStatus: 'Normal',
};

const MissionContext = createContext<MissionContextType | undefined>(undefined);

export const MissionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [missionData, setMissionData] = useState<MissionData>(defaultData);
  const [alerts, setAlerts] = useState<string[]>([]);

  useEffect(() => {
    loadMissionData();
  }, []);

  useEffect(() => {
    checkAlerts(missionData);
  }, [missionData]);

  const loadMissionData = async () => {
    try {
      const savedData = await AsyncStorage.getItem('@mission_data');
      if (savedData) {
        setMissionData(JSON.parse(savedData));
      }
    } catch (error) {
      console.error('Failed to load mission data', error);
    }
  };

  const updateMissionData = async (newData: Partial<MissionData>) => {
    const updated = { ...missionData, ...newData };
    setMissionData(updated);
    try {
      await AsyncStorage.setItem('@mission_data', JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save mission data', error);
    }
  };

  const checkAlerts = (data: MissionData) => {
    const newAlerts: string[] = [];
    if (data.energy < 20) newAlerts.push('CRITICAL: Energy levels below 20%');
    if (data.comms < 30) newAlerts.push('WARNING: Communication signal weak');
    if (data.orbitalStability < 50) newAlerts.push('DANGER: Orbital stability compromised');
    if (data.sensorsStatus.toLowerCase() === 'critical') newAlerts.push('ALERT: Sensor failure detected');
    setAlerts(newAlerts);
  };

  return (
    <MissionContext.Provider value={{ missionData, updateMissionData, alerts }}>
      {children}
    </MissionContext.Provider>
  );
};

export const useMission = () => {
  const context = useContext(MissionContext);
  if (!context) {
    throw new Error('useMission must be used within a MissionProvider');
  }
  return context;
};
