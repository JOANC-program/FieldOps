import React, { useState } from 'react';
import { 
  StyleSheet, Text, View, TextInput, TouchableOpacity, 
  Alert, ActivityIndicator, ScrollView, SafeAreaView 
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { db } from '../../firebaseConfig';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function CreateIncidentScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [urgency, setUrgency] = useState('Baja');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert("Error", "Todos los campos son obligatorios");
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, 'incidents'), {
        title,
        description,
        urgency,
        createdAt: serverTimestamp(),
      });
      Alert.alert("Éxito", "Incidente reportado correctamente");
      setTitle('');
      setDescription('');
      setUrgency('Baja');
    } catch (error: any) {
      Alert.alert("Error", "No se pudo guardar: " + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView contentContainerStyle={styles.formContainer}>
        <Text style={styles.mainHeader}>Reportar Incidencia</Text>
        
        <Text style={styles.label}>Título</Text>
        <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Título de la falla" />

        <Text style={styles.label}>Descripción</Text>
        <TextInput 
          style={[styles.input, styles.textArea]} 
          value={description} 
          onChangeText={setDescription} 
          multiline 
          placeholder="Detalle técnico..."
        />

        <Text style={styles.label}>Urgencia</Text>
        <View style={styles.pickerBox}>
          <Picker selectedValue={urgency} onValueChange={(v) => setUrgency(v)}>
            <Picker.Item label="🟢 Baja" value="Baja" />
            <Picker.Item label="🟡 Media" value="Media" />
            <Picker.Item label="🔴 Alta" value="Alta" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleSubmit} disabled={submitting}>
          {submitting ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>GUARDAR REPORTE</Text>}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#fff' },
  formContainer: { padding: 20 },
  mainHeader: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#1c1e21' },
  label: { fontSize: 14, fontWeight: '700', marginTop: 10, color: '#4b4f56' },
  input: { borderBottomWidth: 1, borderColor: '#ccd0d5', paddingVertical: 10, fontSize: 16, marginBottom: 10 },
  textArea: { height: 80, textAlignVertical: 'top' },
  pickerBox: { borderWidth: 1, borderColor: '#ccd0d5', borderRadius: 8, marginTop: 10, overflow: 'hidden' },
  btn: { backgroundColor: '#1877f2', padding: 15, borderRadius: 8, marginTop: 25, alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});