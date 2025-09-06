import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GivePleasure() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <Image
        source={require('../../assets/back.png')}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
      />
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <View style={styles.innerWrapper}>
          <Text style={styles.text}>Give Pleasure Page</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  innerWrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 24,
  },
  text: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
}); 