import React, { useState, useEffect } from 'react';
import { StyleSheet, FlatList, ActivityIndicator, View } from 'react-native';
import { db } from '../../firebaseConfig';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

// Componentes del template de Expo
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import ParallaxScrollView from '@/components/parallax-scroll-view';

export default function ListIncidentsScreen() {
  const [incidents, setIncidents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Consulta a Firestore: Nivel 1 - Lectura en tiempo real
    const q = query(collection(db, 'incidents'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setIncidents(items);
      setLoading(false);
    }, (error) => {
      console.error("Error Firestore:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const renderItem = ({ item }: { item: any }) => (
    <ThemedView style={[
      styles.incidentCard, 
      (item.urgency === 'Alta' || item.urgency === 'alta') && styles.highUrgencyCard
    ]}>
      <View style={styles.cardHeader}>
        <ThemedText type="defaultSemiBold" style={styles.cardTitle}>{item.title}</ThemedText>
        <ThemedView style={[
          styles.urgencyBadge, 
          item.urgency === 'Alta' ? styles.badgeHigh : 
          item.urgency === 'Media' ? styles.badgeMid : styles.badgeLow
        ]}>
          <ThemedText style={styles.badgeText}>{item.urgency}</ThemedText>
        </ThemedView>
      </View>
      
      <ThemedText style={styles.description}>{item.description}</ThemedText>

      {/* Nivel 3: Mostrar resumen de IA si existe */}
      {item.ai_summary && (
        <ThemedView style={styles.aiContainer}>
          <ThemedText style={styles.aiText}>🤖 {item.ai_summary}</ThemedText>
        </ThemedView>
      )}
    </ThemedView>
  );

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <IconSymbol
          size={310}
          color="#808080"
          name="list.bullet.rectangle.portrait"
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Historial</ThemedText>
      </ThemedView>

      <ThemedText style={styles.subtitle}>Listado de incidencias en tiempo real.</ThemedText>

      {loading ? (
        <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />
      ) : (
        <FlatList
          data={incidents}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          scrollEnabled={false} // Para que funcione dentro del ParallaxScrollView
          ListEmptyComponent={
            <ThemedText style={styles.emptyText}>No hay incidencias reportadas.</ThemedText>
          }
        />
      )}
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#353636',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  subtitle: {
    marginBottom: 20,
    opacity: 0.7,
  },
  incidentCard: {
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#333',
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  highUrgencyCard: {
    borderColor: '#ff4444',
    borderLeftWidth: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardTitle: {
    fontSize: 18,
    flex: 1,
  },
  description: {
    opacity: 0.8,
    fontSize: 14,
  },
  urgencyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeHigh: { backgroundColor: '#ff4444' },
  badgeMid: { backgroundColor: '#ffbb33' },
  badgeLow: { backgroundColor: '#00C851' },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  aiContainer: {
    marginTop: 10,
    padding: 8,
    borderRadius: 6,
    backgroundColor: 'rgba(0,122,255,0.1)',
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  aiText: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#007AFF',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 20,
    opacity: 0.5,
  }
});