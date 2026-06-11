import React from 'react';
import { SafeAreaView } from 'react-native';
import RepositoryList from './components/RepositoryList';
import RepositoryItem from './components/RepositoryItem';

const Main = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <RepositoryList />
    </SafeAreaView>
  );
};

export default Main;