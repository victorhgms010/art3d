import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Home from './src/screens/Home';
import QuemSomos from './src/screens/QuemSomos';
import Catalogo from './src/screens/Catalogo';
import Contato from './src/screens/Contato';
import { colors } from './src/theme/colors';

const Drawer = createDrawerNavigator();

const AppTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.primary,
    border: colors.border,
    primary: colors.primaryStrong,
  },
};

function LogoTitle() {
  return (
    <View style={styles.logoContainer}>
      <Image
        style={styles.logo}
        source={require('./assets/store-front.png')}
        resizeMode="contain"
      />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer theme={AppTheme}>
      <Drawer.Navigator
        screenOptions={{
          headerShown: true,
          headerRight: () => <LogoTitle />,
          headerStyle: {
            backgroundColor: colors.primaryStrong,
            height: 96,
            elevation: 0,
            shadowOpacity: 0,
          },
          headerTintColor: colors.white,
          headerTitleStyle: {
            color: colors.white,
            fontWeight: '700',
          },
          drawerStyle: {
            backgroundColor: '#F7FAFD',
          },
          drawerActiveBackgroundColor: '#DDEFFC',
          drawerActiveTintColor: colors.primaryStrong,
          drawerInactiveTintColor: '#526376',
          drawerLabelStyle: {
            fontWeight: '600',
          },
          sceneStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        <Drawer.Screen name="Home" component={Home} options={{ title: 'Home' }} />
        <Drawer.Screen name="Quem Somos" component={QuemSomos} options={{ title: 'Quem Somos' }} />
        <Drawer.Screen name="Catalogo" component={Catalogo} options={{ title: 'Catálogo' }} />
        <Drawer.Screen name="Contato" component={Contato} options={{ title: 'Contato' }} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    width: '100%',
    paddingLeft: 10,
    paddingRight: 12,
  },
  logo: {
    width: 36,
    height: 36,
  },
});
