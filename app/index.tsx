import { StyleSheet, View, StatusBar, FlatList, TouchableOpacity, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useRef } from 'react';

import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { FloatingActionButton } from '@/components/FloatingActionButton';

const mockNotes = [
  {
    id: '1',
    title: 'Team Standup - Morning',
    date: 'Today 9:00 AM',
    summary: 'Discussed sprint progress, blocked on API integration. Sarah to review PR #123.',
  },
  {
    id: '2',
    title: 'Client Call - Project Review',
    date: 'Yesterday 2:30 PM',
    summary: 'Client approved designs, requested timeline adjustment for launch date.',
  },
  {
    id: '3',
    title: 'Design Review Session',
    date: 'Yesterday 11:00 AM',
    summary: 'Updated wireframes based on user feedback, finalized color palette.',
  },
  {
    id: '4',
    title: 'Weekly All-Hands',
    date: 'Monday 3:00 PM',
    summary: 'Q4 goals announced, new hiring targets discussed, team restructuring.',
  },
];

export default function HomeScreen() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const opacityAnim = useRef(new Animated.Value(1)).current;

  const toggleSidebar = () => {
    const isOpening = !sidebarOpen;
    setSidebarOpen(isOpening);

    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: isOpening ? 250 : 0,
        tension: 100,
        friction: 8,
        useNativeDriver: false,
      }),
      Animated.timing(opacityAnim, {
        toValue: isOpening ? 0.3 : 1,
        duration: 300,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const renderNote = ({ item }: { item: typeof mockNotes[0] }) => (
    <ThemedView style={styles.noteItem}>
      <ThemedText style={styles.noteTitle}>{item.title}</ThemedText>
      <ThemedText style={styles.noteDate}>{item.date}</ThemedText>
      <ThemedText style={styles.noteSummary}>{item.summary}</ThemedText>
    </ThemedView>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* Sidebar */}
      <Animated.View style={[
        styles.sidebar,
        { left: slideAnim.interpolate({
          inputRange: [0, 250],
          outputRange: [-250, 0],
        }) }
      ]}>
        <ThemedView style={styles.sidebarContent}>
          <ThemedText style={styles.sidebarTitle}>Menu</ThemedText>
          <TouchableOpacity style={styles.menuItem}>
            <ThemedText style={styles.menuItemText}>Notes</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <ThemedText style={styles.menuItemText}>Settings</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <ThemedText style={styles.menuItemText}>About</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </Animated.View>

      {/* Main Content */}
      <Animated.View style={[
        styles.mainContent,
        { 
          transform: [{ translateX: slideAnim }],
          opacity: opacityAnim,
        }
      ]}>
        <ThemedView style={styles.navbar}>
          <TouchableOpacity style={styles.hamburgerButton} onPress={toggleSidebar}>
            <View style={styles.hamburgerLine} />
            <View style={styles.hamburgerLine} />
            <View style={styles.hamburgerLine} />
          </TouchableOpacity>
          <ThemedText style={styles.navTitle}>Notes App</ThemedText>
        </ThemedView>
      
        <ThemedView style={styles.content}>
          <ThemedText style={styles.pageTitle}>Notes</ThemedText>
          <FlatList
            data={mockNotes}
            renderItem={renderNote}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
          />
        </ThemedView>
        
        <FloatingActionButton />
      </Animated.View>

      {/* Overlay */}
      {sidebarOpen && (
        <TouchableOpacity 
          style={styles.overlay} 
          onPress={toggleSidebar}
          activeOpacity={1}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 250,
    zIndex: 1000,
  },
  sidebarContent: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 60,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 2,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sidebarTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  menuItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  menuItemText: {
    fontSize: 16,
  },
  mainContent: {
    flex: 1,
  },
  navbar: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  hamburgerButton: {
    width: 24,
    height: 24,
    justifyContent: 'space-between',
    marginRight: 16,
  },
  hamburgerLine: {
    width: 24,
    height: 3,
    backgroundColor: '#333',
    borderRadius: 2,
  },
  navTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginRight: 40,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  pageTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  noteItem: {
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  noteDate: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 8,
  },
  noteSummary: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'transparent',
    zIndex: 999,
  },
});
