import React, { useState } from 'react';
import { SafeAreaView, ScrollView, Text, View } from 'react-native';
import { AddStudentModal } from '../../components/AddStudentModal';
import { DeleteConfirmModal } from '../../components/DeleteConfirmModal';
import { EditStudentModal } from '../../components/EditStudentModal';
import { GradesTable } from '../../components/GradesTable';
import { styles } from '../../components/styles';

export default function App() {
  const [students, setStudents] = useState([
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const calculateFinal = (cal1, cal2) => ((parseFloat(cal1) + parseFloat(cal2)) / 2).toFixed(1);

  const calculateAverage = () => {
    if (students.length === 0) return "0.0";
    const totalFinals = students.reduce((acc, s) => acc + parseFloat(calculateFinal(s.calif1, s.calif2)), 0);
    return (totalFinals / students.length).toFixed(1);
  };

  const generateId = () => Date.now() + Math.random();

  const handleAddStudent = (f) => {
    const newS = { id: generateId(), name: f.name.trim(), calif1: parseFloat(f.calif1), calif2: parseFloat(f.calif2) };
    setStudents([...students, newS]);
    setShowAddModal(false);
  };

  const handleEditStudent = s => { setSelectedStudent(s); setShowEditModal(true); };
  const handleSaveEdit = u => { setStudents(students.map(s => s.id === u.id ? { ...u, name: u.name.trim(), calif1: parseFloat(u.calif1), calif2: parseFloat(u.calif2) } : s)); setShowEditModal(false); setSelectedStudent(null); };

  const handleDeleteClick = s => { setSelectedStudent(s); setShowDeleteModal(true); };
  const handleConfirmDelete = () => { setStudents(students.filter(s => s.id !== selectedStudent.id)); setShowDeleteModal(false); setSelectedStudent(null); };
  const handleCloseModals = () => { setShowAddModal(false); setShowEditModal(false); setShowDeleteModal(false); setSelectedStudent(null); };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <View style={styles.mainCard}>
          <Text style={styles.title}>Sistema de Calificaciones</Text>

          <GradesTable students={students} onEdit={handleEditStudent} onDelete={handleDeleteClick} calculateFinal={calculateFinal} onAdd={() => setShowAddModal(true)} />

          <View style={styles.summary}><Text style={styles.summaryText}>Promedio General: <Text style={styles.summaryValue}>{calculateAverage()}</Text></Text></View>
          <Text style={styles.studentCount}>Total de estudiantes: {students.length}</Text>
        </View>
      </ScrollView>

      <AddStudentModal isOpen={showAddModal} onClose={handleCloseModals} onSave={handleAddStudent} />
      <EditStudentModal isOpen={showEditModal} onClose={handleCloseModals} onSave={handleSaveEdit} student={selectedStudent} />
      <DeleteConfirmModal isOpen={showDeleteModal} onClose={handleCloseModals} onConfirm={handleConfirmDelete} studentName={selectedStudent?.name || ''} />
    </SafeAreaView>
  );
}
