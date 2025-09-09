import React, { useEffect, useState } from 'react';
import { Alert, Modal, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from '../components/styles';

export const EditStudentModal = ({ isOpen, onClose, onSave, student }) => {
  const [formData, setFormData] = useState({ name: '', calif1: '', calif2: '' });

  useEffect(() => {
    if (student) setFormData({ name: student.name, calif1: student.calif1.toString(), calif2: student.calif2.toString() });
  }, [student]);

  const handleSubmit = () => {
    const cal1 = parseFloat(formData.calif1);
    const cal2 = parseFloat(formData.calif2);

    if (!formData.name || isNaN(cal1) || isNaN(cal2)) {
      Alert.alert('Error', 'Todos los campos son obligatorios y deben ser números');
      return;
    }

    if (cal1 < 0 || cal1 > 10 || cal2 < 0 || cal2 > 10) {
      Alert.alert('Error', 'Las calificaciones deben estar entre 0 y 10');
      return;
    }

    onSave({ ...student, name: formData.name, calif1: formData.calif1, calif2: formData.calif2 });
  };

  if (!student) return null;

  return (
    <Modal visible={isOpen} transparent animationType="fade">
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalHeader}>Editar Estudiante</Text>
          <View style={styles.formGroup}>
            <TextInput style={styles.input} placeholder="Nombre del estudiante" value={formData.name} onChangeText={text => setFormData({ ...formData, name: text })} />
            <TextInput style={styles.input} placeholder="Calificación 1" value={formData.calif1} onChangeText={text => setFormData({ ...formData, calif1: text })} keyboardType="numeric" />
            <TextInput style={styles.input} placeholder="Calificación 2" value={formData.calif2} onChangeText={text => setFormData({ ...formData, calif2: text })} keyboardType="numeric" />
          </View>
          <View style={styles.modalButtons}>
            <TouchableOpacity onPress={onClose} style={styles.cancelButton}><Text style={styles.buttonText}>Cancelar</Text></TouchableOpacity>
            <TouchableOpacity onPress={handleSubmit} style={styles.saveButton}><Text style={styles.buttonText}>Actualizar</Text></TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
