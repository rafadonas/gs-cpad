import React from 'react';
import { StyleSheet, ScrollView, View, Text } from 'react-native';
import { useMission } from '../../context/MissionContext';
import { MetricCard } from '../../components/MetricCard';
import { AlertBanner } from '../../components/AlertBanner';

export default function DashboardScreen() {
  const { missionData, alerts } = useMission();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>MISSION TELEMETRY</Text>
      
      <AlertBanner alerts={alerts} />

      <View style={styles.grid}>
        <MetricCard 
          label="Energy" 
          value={missionData.energy} 
          unit="%" 
          isCritical={missionData.energy < 20} 
        />
        <MetricCard 
          label="Comms" 
          value={missionData.comms} 
          unit="%" 
          isCritical={missionData.comms < 30} 
        />
        <MetricCard 
          label="Stability" 
          value={missionData.orbitalStability} 
          unit="%" 
          isCritical={missionData.orbitalStability < 50} 
        />
        <MetricCard 
          label="Sensors" 
          value={missionData.sensorsStatus} 
          isCritical={missionData.sensorsStatus.toLowerCase() === 'critical'} 
        />
      </View>

      <View style={styles.systemStatus}>
        <Text style={styles.statusTitle}>SYSTEM STATUS: OPERATIONAL</Text>
        <Text style={styles.timestamp}>LAST UPDATE: {new Date().toLocaleTimeString()}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 20,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  systemStatus: {
    marginTop: 30,
    padding: 15,
    backgroundColor: '#0a0a0a',
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#00ffff',
  },
  statusTitle: {
    color: '#00ffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  timestamp: {
    color: '#444',
    fontSize: 12,
    marginTop: 5,
  },
});
