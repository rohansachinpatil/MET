import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
} from 'react-native';

export function HomeScreen() {
  const [selectedDate, setSelectedDate] = useState(25);

  const dates = [
    { day: 'Sun', date: 22 },
    { day: 'Mon', date: 23 },
    { day: 'Tue', date: 24 },
    { day: 'Wed', date: 25 },
    { day: 'Thu', date: 26 },
    { day: 'Fri', date: 27 },
    { day: 'Sat', date: 28 },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        {/* Top Header */}
        <View style={styles.topHeader}>
          <View style={styles.profileRow}>
            <View style={styles.avatarBorder}>
              <Text style={styles.avatarText}>RP</Text>
            </View>
            <View>
              <Text style={styles.greetingSub}>Hello, Rohan</Text>
              <Text style={styles.dateHeader}>Today 26 Aug.</Text>
            </View>
          </View>

          <View style={styles.pointsBadge}>
            <Text style={styles.pointsText}>🏆 780 pts</Text>
          </View>
        </View>

        {/* Big Numbers Callout */}
        <View style={styles.summaryCallout}>
          <View style={styles.numbersRow}>
            <Text style={styles.numBlack}>01</Text>
            <Text style={styles.numGray}>04</Text>
            <Text style={styles.numLabel}>Tot Activities Today</Text>
          </View>
        </View>

        {/* Horizontal Date Selector Strip */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.dateStrip}>
          {dates.map((d) => {
            const isSelected = selectedDate === d.date;
            return (
              <TouchableOpacity
                key={d.date}
                onPress={() => setSelectedDate(d.date)}
                style={[styles.dateCard, isSelected && styles.dateCardActive]}
              >
                <Text style={[styles.dayText, isSelected && styles.textWhite]}>{d.day}</Text>
                <Text style={[styles.dateText, isSelected && styles.textWhite]}>{d.date}</Text>
                {isSelected && <View style={styles.dotIndicator} />}
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Hero Featured Session Card */}
        <View style={styles.heroCard}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>NEXT SESSION • LAB 402</Text>
          </View>
          <Text style={styles.heroTitle}>Dr. Archana Sharma</Text>
          <Text style={styles.heroSub}>Database Management Systems (CS501)</Text>

          <View style={styles.heroStatsRow}>
            <View>
              <Text style={styles.statLabel}>Next Session</Text>
              <Text style={styles.statVal}>Today • 09:15 AM</Text>
            </View>
            <View>
              <Text style={styles.statLabel}>Duration</Text>
              <Text style={styles.statVal}>1h 30m Practical</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.qrButton} activeOpacity={0.8}>
            <Text style={styles.qrButtonText}>Start Attendance Check-in →</Text>
          </TouchableOpacity>
        </View>

        {/* Pastel Cards Grid */}
        <Text style={styles.sectionHeader}>Your Plan & Schedule</Text>

        <View style={styles.pastelRow}>
          <View style={[styles.pastelCard, { backgroundColor: '#FFF7ED' }]}>
            <Text style={[styles.pillTag, { backgroundColor: '#FED7AA', color: '#9A3412' }]}>
              Core Subject
            </Text>
            <Text style={styles.pastelTitle}>Operating Systems</Text>
            <Text style={styles.pastelSub}>26 Nov. • 10:15 - 11:15</Text>
          </View>

          <View style={[styles.pastelCard, { backgroundColor: '#F0F9FF' }]}>
            <Text style={[styles.pillTag, { backgroundColor: '#BAE6FD', color: '#075985' }]}>
              Attendance
            </Text>
            <Text style={styles.pastelTitle}>88.5% Balance</Text>
            <Text style={styles.pastelSub}>Above 75% SPPU threshold</Text>
          </View>
        </View>
      </ScrollView>

      {/* Floating Pill Bottom Dock */}
      <View style={styles.dockContainer}>
        <View style={styles.bottomDock}>
          <TouchableOpacity style={styles.dockItemActive}>
            <Text style={styles.dockIconActive}>🏠</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dockItem}>
            <Text style={styles.dockIcon}>⏰</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dockItem}>
            <Text style={styles.dockIcon}>🎟️</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.dockItem}>
            <Text style={styles.dockIcon}>💼</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 90,
    gap: 16,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarBorder: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F97316',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 14,
  },
  greetingSub: {
    color: '#6B7280',
    fontSize: 12,
    fontWeight: '500',
  },
  dateHeader: {
    color: '#111827',
    fontSize: 14,
    fontWeight: '800',
  },
  pointsBadge: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  pointsText: {
    color: '#111827',
    fontSize: 12,
    fontWeight: '700',
  },
  summaryCallout: {
    marginTop: 4,
  },
  numbersRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
  },
  numBlack: {
    fontSize: 40,
    fontWeight: '900',
    color: '#111827',
  },
  numGray: {
    fontSize: 40,
    fontWeight: '900',
    color: '#9CA3AF',
  },
  numLabel: {
    fontSize: 12,
    color: '#6B7280',
    maxWidth: 80,
    fontWeight: '600',
  },
  dateStrip: {
    flexDirection: 'row',
  },
  dateCard: {
    width: 48,
    height: 64,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  dateCardActive: {
    backgroundColor: '#111827',
  },
  dayText: {
    fontSize: 11,
    color: '#6B7280',
  },
  dateText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#111827',
    marginTop: 2,
  },
  textWhite: {
    color: '#FFFFFF',
  },
  dotIndicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
    marginTop: 4,
  },
  heroCard: {
    backgroundColor: '#FEF3C7',
    borderRadius: 24,
    padding: 20,
    gap: 10,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FDE68A',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  heroBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    color: '#92400E',
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: '900',
    color: '#111827',
  },
  heroSub: {
    fontSize: 12,
    color: '#4B5563',
  },
  heroStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#FCD34D',
  },
  statLabel: {
    fontSize: 10,
    color: '#6B7280',
  },
  statVal: {
    fontSize: 12,
    fontWeight: '700',
    color: '#111827',
  },
  qrButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 6,
  },
  qrButtonText: {
    color: '#111827',
    fontWeight: '800',
    fontSize: 12,
  },
  sectionHeader: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
  },
  pastelRow: {
    flexDirection: 'row',
    gap: 12,
  },
  pastelCard: {
    flex: 1,
    borderRadius: 20,
    padding: 16,
    gap: 6,
  },
  pillTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    fontSize: 9,
    fontWeight: '800',
  },
  pastelTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#111827',
  },
  pastelSub: {
    fontSize: 11,
    color: '#4B5563',
  },
  dockContainer: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  bottomDock: {
    flexDirection: 'row',
    backgroundColor: '#111827',
    borderRadius: 30,
    padding: 6,
    gap: 8,
  },
  dockItem: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dockItemActive: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dockIcon: {
    fontSize: 18,
  },
  dockIconActive: {
    fontSize: 18,
  },
});
