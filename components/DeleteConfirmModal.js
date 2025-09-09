import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../components/styles';

export const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, studentName }) => (
  <Modal visible={isOpen} transparent animationType="fade">
    <View style={styles.modalContainer}>
      <View style={styles.modalContent}>
        <Text style={styles.modalHeader}>Confirmar Eliminación</Text>
        <View style={{ marginBottom: 20 }}>
          <Text style={{ color: '#6b7280', marginBottom: 8 }}>¿Estás seguro de que deseas eliminar al estudiante:</Text>
          <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#dc2626' }}>{studentName}?</Text>
          <Text style={{ fontSize: 12, color: '#6b7280', marginTop: 8 }}>Esta acción no se puede deshacer.</Text>
        </View>
        <View style={styles.modalButtons}>
          <TouchableOpacity onPress={onClose} style={styles.cancelButton}><Text style={styles.buttonText}>Cancelar</Text></TouchableOpacity>
          <TouchableOpacity onPress={onConfirm} style={styles.deleteButton}><Text style={styles.buttonText}>Eliminar</Text></TouchableOpacity>
        </View>
      </View>
    </View>
  </Modal>
);
