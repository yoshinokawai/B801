import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import SectionHeader from './SectionHeader';

const HorizontalListSection = ({ title, actionLabel, actionIcon, onActionPress, data, renderItem }) => {
  return (
    <View style={styles.container}>
      <SectionHeader 
        title={title} 
        actionLabel={actionLabel} 
        actionIcon={actionIcon} 
        onActionPress={onActionPress} 
      />
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={data}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
  },
  listContent: {
    paddingLeft: 16,
    paddingRight: 16,
  },
});

export default HorizontalListSection;
