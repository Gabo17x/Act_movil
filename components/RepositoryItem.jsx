import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import RepositoryItem from './components/RepositoryItem';

const RepositoryItem = ({ item }) => {
  return (
    <View style={styles.container}>
      {/* 1. Nombre completo del repositorio */}
      <Text style={styles.title}>Full name: {item.fullName}</Text>
      
      {/* 2. Descripción */}
      <Text style={styles.description}>Description: {item.description}</Text>
      
      {/* 3. Idioma */}
      <Text style={styles.text}>Language: {item.language}</Text>
      
      {/* 4. Estadísticas del repositorio */}
      <View style={styles.statsContainer}>
        <Text style={styles.text}>Stars: {item.stargazersCount}</Text>
        <Text style={styles.text}>Forks: {item.forksCount}</Text>
        <Text style={styles.text}>Reviews: {item.reviewCount}</Text>
        <Text style={styles.text}>Rating: {item.ratingAverage}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 15,
    backgroundColor: '#ffffff',
  },
  title: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#000000',
  },
  description: {
    color: '#555555',
    marginVertical: 4,
  },
  text: {
    fontSize: 14,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
});

export default RepositoryItem;