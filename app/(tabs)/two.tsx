import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useMission } from '../../context/MissionContext';
import { useRouter } from 'expo-router';

export default function UpdateScreen() {
  const { missionData, updateMissionData } = useMission();
  const router = useRouter();

  const [form, setForm] = useState({
    energy: missionData.energy.toString(),
    comms: missionData.comms.toString(),
    orbitalStability: missionData.orbitalStability.toString(),
    sensorsStatus: missionData.sensorsStatus,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    
    if (!form.energy || isNaN(Number(form.energy)) || Number(form.energy) < 0 || Number(form.energy) > 100) {
      newErrors.energy = 'Energy must be between 0 and 100';
    }
    if (!form.comms || isNaN(Number(form.comms)) || Number(form.comms) < 0 || Number(form.comms) > 100) {
      newErrors.comms = 'Comms must be between 0 and 100';
    }
    if (!form.orbitalStability || isNaN(Number(form.orbitalStability)) || Number(form.orbitalStability) < 0 || Number(form.orbitalStability) > 100) {
      newErrors.orbitalStability = 'Stability must be between 0 and 100';
    }
    if (!form.sensorsStatus.trim()) {
      newErrors.sensorsStatus = 'Status is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (validate()) {
      await updateMissionData({
        energy: Number(form.energy),
        comms: Number(form.comms),
        orbitalStability: Number(form.orbitalStability),
        sensorsStatus: form.sensorsStatus,
      });
      Alert.alert('Success', 'Mission parameters updated successfully.');
      router.replace('/');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>UPDATE PARAMETERS</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>ENERGY LEVEL (%)</Text>
        <TextInput
          style={[styles.input, errors.energy && styles.inputError]}
          value={form.energy}
          onChangeText={(text) => setForm({ ...form, energy: text })}
          keyboardType="numeric"
          placeholderTextColor="#444"
        />
        {errors.energy && <Text style={styles.errorText}>{errors.energy}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>COMMUNICATIONS SIGNAL (%)</Text>
        <TextInput
          style={[styles.input, errors.comms && styles.inputError]}
          value={form.comms}
          onChangeText={(text) => setForm({ ...form, comms: text })}
          keyboardType="numeric"
          placeholderTextColor="#444"
        />
        {errors.comms && <Text style={styles.errorText}>{errors.comms}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>ORBITAL STABILITY (%)</Text>
        <TextInput
          style={[styles.input, errors.orbitalStability && styles.inputError]}
          value={form.orbitalStability}
          onChangeText={(text) => setForm({ ...form, orbitalStability: text })}
          keyboardType="numeric"
          placeholderTextColor="#444"
        />
        {errors.orbitalStability && <Text style={styles.errorText}>{errors.orbitalStability}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>SENSORS STATUS</Text>
        <TextInput
          style={[styles.input, errors.sensorsStatus && styles.inputError]}
          value={form.sensorsStatus}
          onChangeText={(text) => setForm({ ...form, sensorsStatus: text })}
          placeholder="e.g. Normal, Critical, Warning"
          placeholderTextColor="#444"
        />
        {errors.sensorsStatus && <Text style={styles.errorText}>{errors.sensorsStatus}</Text>}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>TRANSMIT UPDATES</Text>
      </TouchableOpacity>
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
    fontSize: 24,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 30,
    fontFamily: 'SpaceMono',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: '#888',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#111',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 4,
    color: '#00ffff',
    padding: 12,
    fontSize: 16,
    fontFamily: 'SpaceMono',
  },
  inputError: {
    borderColor: '#ff4444',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 10,
    marginTop: 4,
  },
  button: {
    backgroundColor: '#00ffff',
    padding: 15,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#000',
    fontWeight: '900',
    fontSize: 16,
    letterSpacing: 1,
  },
});
