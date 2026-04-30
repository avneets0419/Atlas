import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { ScrollView, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import OnboardingScreen from '../screens/OnboardingScreen';
import DiscoverScreen from '../screens/DiscoverScreen';
import ItineraryScreen from '../screens/ItineraryScreen';
import MapScreen from '../screens/MapScreen';
import TripDetailScreen from '../screens/TripDetailScreen';

import { useTripStore } from '../store/useTripStore';
import { useTheme } from '../theme/useTheme';

export type RootStackParams = {
    Onboarding: undefined;
    Main: undefined;
    TripDetail: { destinationId: string };
    Itinerary: { destinationId: string };
    Map: { destinationId: string };
};

export type TabParams = {
    Discover: undefined;
    Saved: undefined;
};

const Stack = createStackNavigator<RootStackParams>();
const Tab = createBottomTabNavigator<TabParams>();

function TabIcon({ name, focused, color }: { name: string; focused: boolean; color: string }) {
    const icons: Record<string, string> = {
        Discover: '✦',
        Saved: '♡',
    };
    return (
        <Text style={{ fontSize: focused ? 18 : 16, color, opacity: focused ? 1 : 0.5 }}>
            {icons[name]}
        </Text>
    );
}

function SavedScreen() {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<StackNavigationProp<RootStackParams>>();
    const saved = useTripStore((s) => s.savedDestinations);

    if (saved.length === 0) {
        return (
            <View style={{ flex: 1, backgroundColor: theme.background, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
                <Text style={{ fontSize: 40 }}>🗺</Text>
                <Text style={{ color: theme.text, fontSize: 18, fontWeight: '600' }}>No saved trips yet</Text>
                <Text style={{ color: theme.textSecondary, fontSize: 14 }}>Swipe right on a destination to save it</Text>
            </View>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: theme.background }}>
            {/* Header */}
            <View style={{ paddingTop: insets.top + 16, paddingHorizontal: 24, paddingBottom: 16, borderBottomWidth: 0.5, borderBottomColor: theme.border }}>
                <Text style={{ color: theme.accent, fontSize: 10, fontWeight: '700', letterSpacing: 2, marginBottom: 4 }}>
                    MY TRIPS
                </Text>
                <Text style={{ color: theme.text, fontSize: 26, fontWeight: '700', letterSpacing: -0.5 }}>
                    Saved {saved.length} {saved.length === 1 ? 'Destination' : 'Destinations'}
                </Text>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ padding: 20, gap: 14 }}
            >
                {saved.map((destination, index) => (
                    <MotiView
                        key={destination.id}
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'spring', damping: 18, stiffness: 150, delay: index * 80 }}
                    >
                        <TouchableOpacity
                            activeOpacity={0.85}
                            onPress={() => navigation.navigate('TripDetail', { destinationId: destination.id })}
                            style={{ borderRadius: 20, overflow: 'hidden', borderWidth: 0.5, borderColor: theme.border }}
                        >
                            {/* Card image */}
                            <Image
                                source={{ uri: destination.image }}
                                style={{ width: '100%', height: 180 }}
                                resizeMode="cover"
                            />

                            {/* Gradient overlay */}
                            <LinearGradient
                                colors={['transparent', 'rgba(0,0,0,0.75)']}
                                style={StyleSheet.absoluteFillObject}
                            />

                            {/* Content */}
                            <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: 16 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={{ color: '#fff', fontSize: 20, fontWeight: '700', letterSpacing: -0.4 }}>
                                            {destination.name}
                                        </Text>
                                        <Text style={{ color: 'rgba(255,255,255,0.65)', fontSize: 12, fontWeight: '500', letterSpacing: 1, textTransform: 'uppercase', marginTop: 2 }}>
                                            {destination.country}
                                        </Text>
                                    </View>

                                    {/* View itinerary button */}
                                    <TouchableOpacity
                                        onPress={() => navigation.navigate('Itinerary', { destinationId: destination.id })}
                                        style={{
                                            backgroundColor: 'rgba(200,169,110,0.2)',
                                            borderWidth: 1,
                                            borderColor: '#C8A96E',
                                            borderRadius: 12,
                                            paddingHorizontal: 12,
                                            paddingVertical: 7,
                                        }}
                                    >
                                        <Text style={{ color: '#C8A96E', fontSize: 11, fontWeight: '700', letterSpacing: 0.5 }}>
                                            ITINERARY →
                                        </Text>
                                    </TouchableOpacity>
                                </View>

                                {/* Highlights */}
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
                                    {destination.highlights.slice(0, 3).map((h) => (
                                        <View
                                            key={h}
                                            style={{
                                                paddingHorizontal: 8,
                                                paddingVertical: 4,
                                                borderRadius: 20,
                                                backgroundColor: 'rgba(255,255,255,0.12)',
                                                borderWidth: 0.5,
                                                borderColor: 'rgba(255,255,255,0.2)',
                                            }}
                                        >
                                            <Text style={{ color: 'rgba(255,255,255,0.8)', fontSize: 11 }}>{h}</Text>
                                        </View>
                                    ))}
                                </View>
                            </View>

                            {/* Top badges */}
                            <View style={{ position: 'absolute', top: 12, right: 12, flexDirection: 'row', gap: 6 }}>
                                <View style={{ backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20 }}>
                                    <Text style={{ color: '#fff', fontSize: 11, fontWeight: '600' }}>⭐ {destination.rating}</Text>
                                </View>
                                <View style={{ backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20 }}>
                                    <Text style={{ color: '#fff', fontSize: 11, fontWeight: '600' }}>{destination.duration}</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    </MotiView>
                ))}
            </ScrollView>
        </View>
    );
}

function MainTabs() {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarStyle: {
                    backgroundColor: theme.surface,
                    borderTopColor: theme.border,
                    borderTopWidth: 0.5,
                    height: 56 + insets.bottom,
                    paddingBottom: insets.bottom,
                },
                tabBarActiveTintColor: theme.accent,
                tabBarInactiveTintColor: theme.textTertiary,
                tabBarShowLabel: true,
                tabBarLabelStyle: { fontSize: 11, fontWeight: '500', marginTop: -4 },
                tabBarIcon: ({ focused, color }) => (
                    <TabIcon name={route.name} focused={focused} color={color} />
                ),
            })}
        >
            <Tab.Screen name="Discover" component={DiscoverScreen} />
            <Tab.Screen name="Saved" component={SavedScreen} />
        </Tab.Navigator>
    );
}

export default function AppNavigator() {
    const hasOnboarded = useTripStore((s) => s.hasOnboarded);

    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{ headerShown: false, presentation: 'card' }}
                initialRouteName={hasOnboarded ? 'Main' : 'Onboarding'}
            >
                <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                <Stack.Screen name="Main" component={MainTabs} />
                <Stack.Screen
                    name="TripDetail"
                    component={TripDetailScreen}
                    options={{ presentation: 'card', gestureEnabled: true }}
                />
                <Stack.Screen
                    name="Itinerary"
                    component={ItineraryScreen}
                    options={{ presentation: 'modal', gestureEnabled: true }}
                />
                <Stack.Screen
                    name="Map"
                    component={MapScreen}
                    options={{ presentation: 'card', gestureEnabled: true }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}