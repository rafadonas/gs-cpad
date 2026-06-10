import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface AlertBannerProps {
  alerts: string[];
}

export const AlertBanner: React.FC<AlertBannerProps> = ({ alerts }) => {
  if (alerts.length === 0) return null;

  return (
    <View style={styles.container}>
      {alerts.map((alert, index) => (
        <View key={index} style={styles.alertBox}>
          <Text style={styles.alertText}>{alert}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    width: '100%',
  },
  alertBox: {
    backgroundColor: '#ff4444',
    padding: 10,
    borderRadius: 4,
    marginBottom: 5,
    borderLeftWidth: 5,
    borderLeftColor: '#990000',
  },
  alertText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
