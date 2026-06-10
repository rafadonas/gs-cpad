import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  isCritical?: boolean;
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, unit, isCritical }) => {
  return (
    <View style={[styles.card, isCritical && styles.criticalCard]}>
      <Text style={styles.label}>{label.toUpperCase()}</Text>
      <View style={styles.valueContainer}>
        <Text style={[styles.value, isCritical && styles.criticalText]}>{value}</Text>
        {unit && <Text style={styles.unit}>{unit}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 16,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#333',
    width: '48%',
  },
  criticalCard: {
    borderColor: '#ff4444',
    backgroundColor: '#2a1a1a',
  },
  label: {
    color: '#888',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  value: {
    color: '#00ffff',
    fontSize: 24,
    fontWeight: '900',
    fontFamily: 'SpaceMono',
  },
  criticalText: {
    color: '#ff4444',
  },
  unit: {
    color: '#666',
    marginLeft: 4,
    fontSize: 14,
  },
});
