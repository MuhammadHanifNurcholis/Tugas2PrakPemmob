import React from 'react';
import { View, Text, StyleSheet, SectionList } from 'react-native';
import { jadwalMingguan } from '../data/jadwal';

const getDayColor = (title) => {
  const colors = {
    Senin: '#3498DB',
    Selasa: '#9B59B6',
    Rabu: '#1ABC9C',
    Kamis: '#E74C3C',
    Jumat: '#F39C12',
    Sabtu: '#2ECC71',
  };
  return colors[title] || '#95A5A6';
};

const RenderSectionHeader = ({ section: { title } }) => (
  <View style={[styles.sectionHeader, { borderLeftColor: getDayColor(title) }]}>
    <View style={[styles.dayDot, { backgroundColor: getDayColor(title) }]} />
    <Text style={styles.sectionHeaderText}>{title}</Text>
  </View>
);

const RenderItem = ({ item }) => (
  <View style={styles.card}>
    <View style={styles.timeColumn}>
      <Text style={styles.timeStart}>{item.jamMulai}</Text>
      <View style={styles.timeLine} />
      <Text style={styles.timeEnd}>{item.jamSelesai}</Text>
    </View>
    <View style={styles.cardContent}>
      <Text style={styles.itemName}>{item.namaMatkul}</Text>
      <View style={styles.roomContainer}>
        <Text style={styles.roomIcon}>📍</Text>
        <Text style={styles.roomText}>{item.ruangan}</Text>
      </View>
    </View>
  </View>
);

export default function JadwalScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.headerSection}>
        <Text style={styles.headerTitle}>🗓️ Jadwal Mingguan</Text>
        <Text style={styles.headerSubtitle}>Semester Ganjil 2025/2026</Text>
      </View>
      <SectionList
        sections={jadwalMingguan}
        keyExtractor={(item) => item.id}
        renderSectionHeader={RenderSectionHeader}
        renderItem={RenderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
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
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 70,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginTop: 16,
    marginBottom: 6,
    backgroundColor: '#fff',
    borderRadius: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dayDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  sectionHeaderText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2C3E50',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
    marginLeft: 24,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  timeColumn: {
    alignItems: 'center',
    marginRight: 12,
    paddingTop: 1,
  },
  timeStart: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2C3E50',
  },
  timeLine: {
    width: 1,
    height: 16,
    backgroundColor: '#ECF0F1',
    marginVertical: 3,
  },
  timeEnd: {
    fontSize: 12,
    fontWeight: '600',
    color: '#95A5A6',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  roomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roomIcon: {
    fontSize: 13,
    marginRight: 5,
  },
  roomText: {
    fontSize: 13,
    color: '#7F8C8D',
    fontWeight: '500',
  },
});