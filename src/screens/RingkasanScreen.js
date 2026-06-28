import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { mataKuliah } from '../data/mataKuliah';

const getColorByIndex = (index) => {
  const colors = ['#4A90E2', '#7B68EE', '#50C878', '#FF6B6B', '#FFA500'];
  return colors[index % colors.length];
};

export default function RingkasanScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.headerTitle}>📚 Jadwal Kuliah</Text>
        <Text style={styles.headerSubtitle}>Semester Ganjil 2025/2026</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryNumber}>{mataKuliah.length}</Text>
          <Text style={styles.summaryLabel}>Mata Kuliah</Text>
        </View>
        {mataKuliah.map((mk, index) => (
          <View key={mk.id} style={styles.card}>
            <View style={[styles.colorBar, { backgroundColor: getColorByIndex(index) }]} />
            <View style={styles.cardContent}>
              <Text style={styles.itemName}>{mk.nama}</Text>
              <View style={styles.infoRow}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{mk.kode}</Text>
                </View>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{mk.sks} SKS</Text>
                </View>
              </View>
              <Text style={styles.itemDosen}>👨‍🏫 {mk.dosen}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f5f7fa',
    },
    headerSection: {
      backgroundColor: '#2C3E50',
      paddingHorizontal: 20,
      paddingTop: 40,
      paddingBottom: 20,
      alignItems: 'center',
      borderBottomLeftRadius: 24,
      borderBottomRightRadius: 24,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      elevation: 4,
    },
    headerTitle: {
      fontSize: 22,
      fontWeight: '700',
      color: '#fff',
      marginBottom: 4,
    },
    headerSubtitle: {
      fontSize: 13,
      color: '#BDC3C7',
    },
    content: {
      paddingHorizontal: 16,
      paddingBottom: 70,
    },
    summaryCard: {
      backgroundColor: '#fff',
      marginTop: 16,
      marginBottom: 8,
      padding: 16,
      borderRadius: 16,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    summaryNumber: {
      fontSize: 28,
      fontWeight: '700',
      color: '#3498DB',
    },
    summaryLabel: {
      fontSize: 13,
      color: '#7F8C8D',
      marginTop: 4,
    },
    card: {
      backgroundColor: '#fff',
      marginVertical: 6,
      borderRadius: 16,
      overflow: 'hidden',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 6,
      elevation: 3,
    },
    colorBar: {
      height: 4,
      width: '100%',
    },
    cardContent: {
      padding: 14,
    },
    itemName: {
      fontSize: 15,
      fontWeight: '700',
      color: '#2C3E50',
      marginBottom: 6,
    },
    infoRow: {
      flexDirection: 'row',
      marginBottom: 6,
    },
    badge: {
      backgroundColor: '#F0F3F5',
      paddingHorizontal: 8,
      paddingVertical: 3,
      borderRadius: 6,
      marginRight: 6,
    },
    badgeText: {
      fontSize: 11,
      fontWeight: '600',
      color: '#7F8C8D',
    },
    itemDosen: {
      fontSize: 13,
      color: '#3498DB',
      fontWeight: '600',
    },
  });