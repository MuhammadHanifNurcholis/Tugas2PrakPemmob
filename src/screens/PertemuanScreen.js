import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { pertemuan } from '../data/pertemuan';
import { mataKuliah } from '../data/mataKuliah';

const ListHeader = () => (
  <View>
    <View style={styles.headerSection}>
      <Text style={styles.headerTitle}>📖 Daftar Pertemuan</Text>
      <Text style={styles.headerSubtitle}>Semester Ganjil 2025/2026</Text>
    </View>
    <View style={styles.statsCard}>
      <View style={styles.statItem}>
        <Text style={styles.statNumber}>{pertemuan.length}</Text>
        <Text style={styles.statLabel}>Pertemuan</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={styles.statNumber}>{mataKuliah.length}</Text>
        <Text style={styles.statLabel}>Mata Kuliah</Text>
      </View>
    </View>
  </View>
);

const ListEmpty = () => (
  <View style={styles.emptyContainer}>
    <Text style={styles.emptyText}>📭 Tidak ada pertemuan tersedia</Text>
  </View>
);

const ItemSeparator = () => <View style={styles.separator} />;

const RenderItem = ({ item }) => {
  const getPertemuanColor = (ke) => {
    if (ke === 1) return '#3498DB';
    if (ke === 2) return '#9B59B6';
    return '#16A085';
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.itemName}>{item.namaMatkul}</Text>
        <View style={[styles.pertemuanBadge, { backgroundColor: getPertemuanColor(item.pertemuanKe) }]}>
          <Text style={styles.pertemuanBadgeText}>P{item.pertemuanKe}</Text>
        </View>
      </View>
      <Text style={styles.topik}>{item.topik}</Text>
      <View style={styles.dateContainer}>
        <Text style={styles.dateIcon}>📅</Text>
        <Text style={styles.dateText}>{item.tanggal}</Text>
      </View>
    </View>
  );
};

export default function PertemuanScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={pertemuan}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={ListHeader}
        ListEmptyComponent={ListEmpty}
        renderItem={RenderItem}
        contentContainerStyle={styles.listContent}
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
  statsCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    padding: 14,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#3498DB',
  },
  statLabel: {
    fontSize: 12,
    color: '#7F8C8D',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    backgroundColor: '#ECF0F1',
    marginHorizontal: 16,
    height: 40,
  },
  listContent: {
    paddingBottom: 70,
  },
  card: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 14,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  itemName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2C3E50',
    flex: 1,
  },
  pertemuanBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginLeft: 8,
  },
  pertemuanBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
  },
  topik: {
    fontSize: 13,
    color: '#7F8C8D',
    marginBottom: 6,
    lineHeight: 18,
  },
  dateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateIcon: {
    fontSize: 13,
    marginRight: 5,
  },
  dateText: {
    fontSize: 12,
    color: '#3498DB',
    fontWeight: '600',
  },
  separator: {
    height: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 15,
    color: '#BDC3C7',
  },
});