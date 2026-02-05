import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons } from '@expo/vector-icons';
import { Provider as PaperProvider } from 'react-native-paper';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';

// Donor Screens
import DonorDashboardScreen from '../screens/donor/DonorDashboardScreen';
import OrgListScreen from '../screens/donor/OrgListScreen';
import OrgDetailsScreen from '../screens/donor/OrgDetailsScreen';
import DonateFormScreen from '../screens/donor/DonateFormScreen';
import HostEventScreen from '../screens/donor/HostEventScreen';
import EventsListScreen from '../screens/donor/EventsListScreen';

// Organization Screens
import OrgDashboardScreen from '../screens/organization/OrgDashboardScreen';
import OrgProfileScreen from '../screens/organization/OrgProfileScreen';
import OrgDetailsFormScreen from '../screens/organization/OrgDetailsFormScreen';
import UploadDocumentScreen from '../screens/organization/UploadDocumentScreen';
import PreviousDonationsScreen from '../screens/organization/PreviousDonationsScreen';
import CurrentDonationsScreen from '../screens/organization/CurrentDonationsScreen';

// Common Screens
import AboutUsScreen from '../screens/common/AboutUsScreen';
import FAQScreen from '../screens/common/FAQScreen';
import UpdatePasswordScreen from '../screens/common/UpdatePasswordScreen';
import LogoutScreen from '../screens/common/LogoutScreen';

// Context
import { AuthProvider, useAuth } from '../context/AuthContext';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();
const Drawer = createDrawerNavigator();

// Auth Stack
const AuthStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Login" component={LoginScreen} />
    <Stack.Screen name="Register" component={RegisterScreen} />
    <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
  </Stack.Navigator>
);

// Donor Tab Navigator
const DonorTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: string;

        if (route.name === 'Dashboard') {
          iconName = focused ? 'home' : 'home-outline';
        } else if (route.name === 'Browse') {
          iconName = focused ? 'gift' : 'gift-outline';
        } else if (route.name === 'Events') {
          iconName = focused ? 'calendar' : 'calendar-outline';
        } else if (route.name === 'About') {
          iconName = focused ? 'information-circle' : 'information-circle-outline';
        } else if (route.name === 'FAQ') {
          iconName = focused ? 'help-circle' : 'help-circle-outline';
        } else {
          iconName = 'help-circle';
        }

        return <Ionicons name={iconName as any} size={size} color={color} />;
      },
    })}
    tabBarOptions={{
      activeTintColor: '#e91e63',
      inactiveTintColor: 'gray',
    }}
  >
    <Tab.Screen name="Dashboard" component={DonorDashboardScreen} />
    <Tab.Screen name="Browse" component={OrgListScreen} />
    <Tab.Screen name="Events" component={EventsListScreen} />
    <Tab.Screen name="About" component={AboutUsScreen} />
    <Tab.Screen name="FAQ" component={FAQScreen} />
  </Tab.Navigator>
);

// Donor Drawer Navigator
const DonorDrawer = () => (
  <Drawer.Navigator>
    <Drawer.Screen name="Home" component={DonorTabs} options={{ drawerLabel: 'Dashboard' }} />
    <Drawer.Screen name="HostEvent" component={HostEventScreen} options={{ drawerLabel: 'Host Event' }} />
    <Drawer.Screen name="Logout" component={LogoutScreen} options={{ drawerLabel: 'Logout' }} />
  </Drawer.Navigator>
);

// Organization Tab Navigator
const OrgTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      tabBarIcon: ({ focused, color, size }) => {
        let iconName: string;

        if (route.name === 'Dashboard') {
          iconName = focused ? 'home' : 'home-outline';
        } else if (route.name === 'Donations') {
          iconName = focused ? 'list' : 'list-outline';
        } else if (route.name === 'Events') {
          iconName = focused ? 'calendar' : 'calendar-outline';
        } else if (route.name === 'Profile') {
          iconName = focused ? 'person' : 'person-outline';
        } else if (route.name === 'About') {
          iconName = focused ? 'information-circle' : 'information-circle-outline';
        } else {
          iconName = 'help-circle';
        }

        return <Ionicons name={iconName as any} size={size} color={color} />;
      },
    })}
    tabBarOptions={{
      activeTintColor: '#e91e63',
      inactiveTintColor: 'gray',
    }}
  >
    <Tab.Screen name="Dashboard" component={OrgDashboardScreen} />
    <Tab.Screen name="Donations" component={OrgDonationsTabs} />
    <Tab.Screen name="Events" component={EventsListScreen} />
    <Tab.Screen name="Profile" component={OrgProfileScreen} />
    <Tab.Screen name="About" component={AboutUsScreen} />
  </Tab.Navigator>
);

// Organization Donations Tab
const OrgDonationsTabs = () => (
  <Tab.Navigator
    tabBarOptions={{
      activeTintColor: '#e91e63',
      inactiveTintColor: 'gray',
    }}
  >
    <Tab.Screen name="Previous" component={PreviousDonationsScreen} options={{ title: 'Previous' }} />
    <Tab.Screen name="Current" component={CurrentDonationsScreen} options={{ title: 'Current' }} />
  </Tab.Navigator>
);

// Organization Drawer Navigator
const OrgDrawer = () => (
  <Drawer.Navigator>
    <Drawer.Screen name="Home" component={OrgTabs} options={{ drawerLabel: 'Dashboard' }} />
    <Drawer.Screen name="UpdatePassword" component={UpdatePasswordScreen} options={{ drawerLabel: 'Change Password' }} />
    <Drawer.Screen name="Logout" component={LogoutScreen} options={{ drawerLabel: 'Logout' }} />
  </Drawer.Navigator>
);

// Main App Navigator
const AppNavigator = () => {
  const { user, userType, loading } = useAuth();

  if (loading) {
    return null; // Or show a loading screen
  }

  return (
    <NavigationContainer>
      {user ? (
        userType === 'DONOR' ? (
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="DonorMain" component={DonorDrawer} />
            <Stack.Screen name="OrgList" component={OrgListScreen} />
            <Stack.Screen name="OrgDetails" component={OrgDetailsScreen} />
            <Stack.Screen name="DonateForm" component={DonateFormScreen} />
            <Stack.Screen name="HostEvent" component={HostEventScreen} />
          </Stack.Navigator>
        ) : (
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="OrgMain" component={OrgDrawer} />
            <Stack.Screen name="OrgDetailsForm" component={OrgDetailsFormScreen} />
            <Stack.Screen name="UploadDoc" component={UploadDocumentScreen} />
          </Stack.Navigator>
        )
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Auth" component={AuthStack} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};

// Root App Component
export default function App() {
  return (
    <PaperProvider>
      <AuthProvider>
        <AppNavigator />
      </AuthProvider>
    </PaperProvider>
  );
}
