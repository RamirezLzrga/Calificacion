// styles.js
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6', padding: 16 },
  safeArea: { flex: 1 },
  mainCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    flex: 1,
  },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1f2937' },
  buttonGroup: { flexDirection: 'row', gap: 8 },
  primaryButton: { backgroundColor: '#3b82f6', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 8 },
  secondaryButton: { backgroundColor: '#6b7280', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 8 },
  buttonText: { color: '#ffffff', fontWeight: '600' },

  tableContainer: { marginBottom: 20 },
  tableHeader: { backgroundColor: '#f3f4f6', flexDirection: 'row', paddingVertical: 12, paddingHorizontal: 8, borderTopLeftRadius: 8, borderTopRightRadius: 8, alignItems: 'center' },
  tableRow: { flexDirection: 'row', paddingVertical: 12, paddingHorizontal: 8, borderBottomWidth: 1, borderBottomColor: '#e5e7eb', backgroundColor: '#ffffff', alignItems: 'center' },
  tableCell: { flex: 1, textAlign: 'center', fontSize: 14 },
  tableCellHeader: { flex: 1, textAlign: 'center', fontWeight: 'bold', fontSize: 14, color: '#374151' },
  studentName: { fontWeight: '600', color: '#2563eb' },
  gradeBlue: { color: '#2563eb', fontWeight: '500' },
  gradeGreen: { color: '#16a34a', fontWeight: 'bold', fontSize: 16 },
  gradeRed: { color: '#dc2626', fontWeight: 'bold', fontSize: 16 },

  actionButtons: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  editButton: { backgroundColor: '#3b82f6', padding: 8, borderRadius: 6 },
  deleteButton: { backgroundColor: '#dc2626', padding: 8, borderRadius: 6 },

  modalContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0, 0, 0, 0.5)' },
  modalContent: { backgroundColor: '#ffffff', padding: 20, borderRadius: 12, width: '90%', maxWidth: 400 },
  modalHeader: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, color: '#1f2937' },
  formGroup: { marginBottom: 20 },
  input: { borderWidth: 1, borderColor: '#d1d5db', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10, fontSize: 16, marginBottom: 12 },
  modalButtons: { flexDirection: 'row', justifyContent: 'flex-end', gap: 12 },
  saveButton: { backgroundColor: '#16a34a', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },
  cancelButton: { backgroundColor: '#6b7280', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 8 },

  summary: { backgroundColor: '#faf5ff', padding: 16, borderRadius: 8, alignItems: 'center', marginBottom: 16, borderWidth: 1, borderColor: '#e879f9' },
  summaryText: { fontSize: 16, fontWeight: '600', color: '#7c3aed' },
  summaryValue: { fontSize: 20, fontWeight: 'bold', color: '#7c3aed', marginLeft: 8 },

  studentCount: { textAlign: 'center', color: '#6b7280', fontSize: 14 },
  emptyState: { textAlign: 'center', paddingVertical: 40, color: '#6b7280' },
});
