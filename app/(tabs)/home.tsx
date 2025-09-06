import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { Button, Card, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const { height: windowHeight } = Dimensions.get('window');
const SPACING = 12;

export default function HomeScreen() {
  const { colors } = useTheme();
  const router = useRouter();
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: 'transparent' }]} edges={['left', 'right', 'bottom']}>
      <View style={styles.innerWrapper}>
        <Card style={[styles.dialog, { backgroundColor: colors.surface }]} elevation={2}>
          <Card.Content>
            <Text variant="bodyLarge" style={[styles.message, { color: colors.onSurface, fontFamily: 'Jersey10_400Regular' }]}>Please select one of the options below</Text>
          </Card.Content>
        </Card>
        <View style={styles.buttonContainer}>
          <View style={styles.buttonWrapper}>
            <Button
              mode="contained"
              onPress={() => router.push('/give')}
              contentStyle={styles.buttonContent}
              style={[styles.button, { backgroundColor: colors.primary }]}
            >
              <Text style={[styles.buttonLabel, { fontFamily: 'Jersey10_400Regular' }]}>Give Pleasure</Text>
            </Button>
          </View>
          <View style={styles.buttonWrapper}>
            <Button
              mode="contained"
              onPress={() => router.push('/take')}
              contentStyle={styles.buttonContent}
              style={[styles.button, { backgroundColor: colors.secondary }]}
            >
              <Text style={[styles.buttonLabel, { fontFamily: 'Jersey10_400Regular' }]}>Take Pleasure</Text>
            </Button>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  innerWrapper: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: SPACING * 2,
    paddingBottom: SPACING,
  },
  dialog: {
    width: '100%',
    marginBottom: SPACING,
    borderRadius: 16,
    elevation: 2,
    alignSelf: 'center',
  },
  message: {
    textAlign: 'center',
    fontSize: 18,
  },
  buttonContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'stretch',
    gap: SPACING,
    paddingBottom: SPACING * 2,
  },
  buttonWrapper: {
    flex: 1,
    justifyContent: 'center',
  },
  button: {
    flex: 1,
    width: '100%',
    minHeight: windowHeight * 0.18,
    justifyContent: 'center',
    borderRadius: 32,
    marginVertical: 0,
    marginHorizontal: 0,
    alignSelf: 'center',
    elevation: 2,
  },
  buttonContent: {
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonLabel: {
    fontSize: 32,
    letterSpacing: 1,
    textAlign: 'center',
  },
}); 