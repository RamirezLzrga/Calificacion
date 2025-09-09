import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../components/styles';

export const GradesTable = ({ students, onEdit, onDelete, calculateFinal, onAdd }) => (
  <View style={styles.tableContainer}>
    <View style={styles.tableHeader}>
      <Text style={[styles.tableCellHeader, { flex: 0.5 }]}>No.</Text>
      <Text style={[styles.tableCellHeader, { flex: 2 }]}>Nombre</Text>
      <Text style={[styles.tableCellHeader, { flex: 1 }]}>Calif 1</Text>
      <Text style={[styles.tableCellHeader, { flex: 1 }]}>Calif 2</Text>
      <Text style={[styles.tableCellHeader, { flex: 1 }]}>Final</Text>
      <Text style={[styles.tableCellHeader, { flex: 1.5 }]}>Acciones</Text>

      {/* Botón agregar */}
      <TouchableOpacity onPress={onAdd} style={[styles.primaryButton, { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 4, marginLeft: 8 }]}>
        <Text style={styles.buttonText}>➕</Text>
      </TouchableOpacity>
    </View>

    {students.map((s, i) => {
      const final = calculateFinal(s.calif1, s.calif2);
      return (
        <View key={s.id} style={styles.tableRow}>
          <Text style={[styles.tableCell, { flex: 0.5 }]}>{i + 1}</Text>
          <Text style={[styles.tableCell, styles.studentName, { flex: 2 }]}>{s.name}</Text>
          <Text style={[styles.tableCell, styles.gradeBlue, { flex: 1 }]}>{s.calif1}</Text>
          <Text style={[styles.tableCell, styles.gradeBlue, { flex: 1 }]}>{s.calif2}</Text>
          <Text style={[styles.tableCell, parseFloat(final) >= 7 ? styles.gradeGreen : styles.gradeRed, { flex: 1 }]}>{final}</Text>
          <View style={[styles.actionButtons, { flex: 1.5 }]}>
            <TouchableOpacity onPress={() => onEdit(s)} style={styles.editButton}><Text style={styles.buttonText}>✏️</Text></TouchableOpacity>
            <TouchableOpacity onPress={() => onDelete(s)} style={styles.deleteButton}><Text style={styles.buttonText}>🗑️</Text></TouchableOpacity>
          </View>
        </View>
      );
    })}

    {students.length === 0 && <Text style={styles.emptyState}>No hay estudiantes registrados.{'\n'}Haz clic en "➕" para añadir el primer estudiante.</Text>}
  </View>
);
