import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

const CategoryChip = ({ label, selected, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.chip, selected && styles.selected]}
      onPress={onPress}
      activeOpacity={0.75}
    >
      <Text style={[styles.text, selected && styles.selectedText]}>{label}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1A1A2E',
    borderWidth: 1.5,
    borderColor: '#2D2D45',
    marginRight: 8,
  },
  selected: {
    backgroundColor: '#6C63FF',
    borderColor: '#6C63FF',
  },
  text: {
    color: '#9CA3AF',
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  selectedText: {
    color: '#FFFFFF',
  },
});

export default CategoryChip;
