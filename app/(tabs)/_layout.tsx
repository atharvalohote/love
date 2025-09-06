import React, { useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Appbar, BottomNavigation, Text, useTheme } from 'react-native-paper';
import HomeScreen from './home';

const routes = [
  { key: 'home', title: 'Love', focusedIcon: 'heart', unfocusedIcon: 'heart-outline' },
  { key: 'chat', title: 'Chat', focusedIcon: 'chat', unfocusedIcon: 'chat-outline' },
  { key: 'vibrator', title: 'Vibrator', focusedIcon: 'vibrate', unfocusedIcon: 'vibrate' },
];

const BlankPage = ({ label }: { label: string }) => (
  <View style={{ flex: 1 }}>
    <Image
      source={require('../../assets/back.png')}
      style={StyleSheet.absoluteFillObject}
      resizeMode="cover"
    />
    <View style={styles.centered} pointerEvents="box-none">
      <Text style={styles.pageText}>{label}</Text>
    </View>
  </View>
);

const renderScene = ({ route }: { route: { key: string } }) => {
  switch (route.key) {
    case 'home':
      return <HomeScreen />;
    case 'chat':
      return <BlankPage label="Chat" />;
    case 'vibrator':
      return <BlankPage label="Vibrator" />;
    default:
      return null;
  }
};

export default function MaterialBottomNav() {
  const [index, setIndex] = useState(0);
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1 }}>
      <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
        <Appbar.Header style={{ elevation: 0 }}>
          <Appbar.Content
            title="Lovely"
            titleStyle={{
              fontSize: 36,
              fontFamily: 'Jersey10_400Regular',
              letterSpacing: 1,
              color: colors.onPrimaryContainer,
              textAlign: 'center',
            }}
          />
        </Appbar.Header>
        <View style={{ flex: 1 }}>
          <BottomNavigation
            navigationState={{ index, routes }}
            onIndexChange={setIndex}
            renderScene={renderScene}
            activeColor={colors.secondary}
            inactiveColor={colors.secondary}
            barStyle={{ backgroundColor: 'transparent', elevation: 0 }}
            activeIndicatorStyle={{ backgroundColor: 'rgba(255,255,255,0.15)' }}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageText: {
    fontFamily: 'Jersey10_400Regular',
    fontSize: 32,
    color: '#fff',
    textAlign: 'center',
  },
});

