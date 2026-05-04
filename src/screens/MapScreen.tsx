import React, { useRef, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { MotiView } from 'moti';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

import { useTheme } from '../theme/useTheme';
import { DESTINATIONS } from '../data/destinations';
import { RootStackParams } from '../navigation/AppNavigator';

type RouteParams = RouteProp<RootStackParams, 'Map'>;

// Dark map style
const DARK_MAP_STYLE = [
    { elementType: 'geometry', stylers: [{ color: '#0f0f17' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#0f0f17' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
    { featureType: 'administrative.locality', elementType: 'labels.text.fill', stylers: [{ color: '#9896A4' }] },
    { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#9896A4' }] },
    { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#1A2E1A' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1C1C26' }] },
    { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#2A2A38' }] },
    { featureType: 'transit', elementType: 'geometry', stylers: [{ color: '#1C1C26' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0D1B2A' }] },
    { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#4A6080' }] },
];

function AnimatedPin({ color, label }: { color: string; label: string }) {
    return (
        <MotiView
            from={{ scale: 0, translateY: -20, opacity: 0 }}
            animate={{ scale: 1, translateY: 0, opacity: 1 }}
            transition={{ type: 'spring', damping: 12, stiffness: 200, delay: Math.random() * 400 }}
        >
            <View style={styles.pinContainer}>
                <View style={[styles.pinDot, { backgroundColor: color }]}>
                    <Text style={styles.pinDotInner}>✦</Text>
                </View>
                <View style={[styles.pinLabel, { backgroundColor: 'rgba(10,10,15,0.85)' }]}>
                    <Text style={styles.pinLabelText}>{label}</Text>
                </View>
                <View style={[styles.pinTail, { borderTopColor: color }]} />
            </View>
        </MotiView>
    );
}

export default function MapScreen() {
    const { theme, mode } = useTheme();
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const route = useRoute<RouteParams>();
    const mapRef = useRef<MapView>(null);

    const { destinationId } = route.params;
    const activeDestination = DESTINATIONS.find((d) => d.id === destinationId);

    useEffect(() => {
        if (activeDestination && mapRef.current) {
            setTimeout(() => {
                mapRef.current?.animateToRegion(
                    {
                        latitude: activeDestination.coordinates.latitude,
                        longitude: activeDestination.coordinates.longitude,
                        latitudeDelta: 2.5,
                        longitudeDelta: 2.5,
                    },
                    1000
                );
            }, 500);
        }
    }, [activeDestination]);

    const initialRegion = activeDestination
        ? {
            latitude: activeDestination.coordinates.latitude,
            longitude: activeDestination.coordinates.longitude,
            latitudeDelta: 8,
            longitudeDelta: 8,
        }
        : {
            latitude: 20,
            longitude: 10,
            latitudeDelta: 80,
            longitudeDelta: 80,
        };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            <MapView
                ref={mapRef}
                style={StyleSheet.absoluteFillObject}
                provider={PROVIDER_GOOGLE}
                customMapStyle={mode === 'dark' ? DARK_MAP_STYLE : []}
                initialRegion={initialRegion}
                showsCompass={false}
                showsScale={false}
            >
                {DESTINATIONS.map((dest) => (
                    <Marker
                        key={dest.id}
                        coordinate={dest.coordinates}
                        anchor={{ x: 0.5, y: 1 }}
                    >
                        <AnimatedPin
                            color={dest.id === destinationId ? '#C8A96E' : '#6E9CC8'}
                            label={dest.name}
                        />
                    </Marker>
                ))}
            </MapView>

            {/* Back button */}
            <MotiView
                from={{ opacity: 0, translateY: -10 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 400 }}
                style={[styles.backContainer, { paddingTop: insets.top + 12 }]}
            >
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={[styles.backBtn, { backgroundColor: theme.surface }]}
                >
                    <Text style={[styles.backIcon, { color: theme.text }]}>←</Text>
                </TouchableOpacity>

                {activeDestination && (
                    <View style={[styles.destinationBadge, { backgroundColor: theme.surface }]}>
                        <Text style={[styles.destBadgeName, { color: theme.text }]}>{activeDestination.name}</Text>
                        <Text style={[styles.destBadgeCountry, { color: theme.textSecondary }]}>{activeDestination.country}</Text>
                    </View>
                )}
            </MotiView>

            {/* Bottom info card */}
            {activeDestination && (
                <MotiView
                    from={{ translateY: 100, opacity: 0 }}
                    animate={{ translateY: 0, opacity: 1 }}
                    transition={{ type: 'spring', damping: 20, delay: 600 }}
                    style={[
                        styles.infoCard,
                        {
                            backgroundColor: theme.surface,
                            borderColor: theme.border,
                            paddingBottom: insets.bottom + 20,
                        },
                    ]}
                >
                    <View style={styles.infoRow}>
                        <View>
                            <Text style={[styles.infoCoord, { color: theme.textTertiary }]}>
                                {activeDestination.coordinates.latitude.toFixed(4)}° N,{' '}
                                {activeDestination.coordinates.longitude.toFixed(4)}° E
                            </Text>
                            <Text style={[styles.infoName, { color: theme.text }]}>{activeDestination.name}</Text>
                        </View>
                        <View style={[styles.tempBadge, { backgroundColor: theme.accentSoft }]}>
                            <Text style={[styles.tempText, { color: theme.accent }]}>{activeDestination.temperature}</Text>
                        </View>
                    </View>

                    <Text style={[styles.infoTagline, { color: theme.textSecondary }]}>
                        {activeDestination.tagline}
                    </Text>

                    <View style={styles.highlights}>
                        {activeDestination.highlights.map((h) => (
                            <View key={h} style={[styles.hChip, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
                                <Text style={[styles.hChipText, { color: theme.textSecondary }]}>{h}</Text>
                            </View>
                        ))}
                    </View>
                </MotiView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#0A0A0F' },
    backContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        gap: 12,
    },
    backBtn: {
        width: 42,
        height: 42,
        borderRadius: 21,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    backIcon: { fontSize: 20, fontWeight: '600' },
    destinationBadge: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    destBadgeName: { fontSize: 15, fontWeight: '700', letterSpacing: -0.3 },
    destBadgeCountry: { fontSize: 12, marginTop: 1 },
    infoCard: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        borderTopLeftRadius: 28,
        borderTopRightRadius: 28,
        paddingHorizontal: 24,
        paddingTop: 20,
        borderTopWidth: 0.5,
        borderLeftWidth: 0.5,
        borderRightWidth: 0.5,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    infoCoord: { fontSize: 11, fontWeight: '500', marginBottom: 4 },
    infoName: { fontSize: 22, fontWeight: '700', letterSpacing: -0.5 },
    tempBadge: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 12,
    },
    tempText: { fontSize: 16, fontWeight: '700' },
    infoTagline: { fontSize: 14, lineHeight: 20, marginBottom: 14 },
    highlights: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    hChip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 0.5,
    },
    hChipText: { fontSize: 12, fontWeight: '500' },
    pinContainer: { alignItems: 'center' },
    pinDot: {
        width: 34,
        height: 34,
        borderRadius: 17,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 6,
    },
    pinDotInner: { color: '#000', fontSize: 14 },
    pinLabel: {
        marginTop: 4,
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 6,
    },
    pinLabelText: { color: '#F0EFE8', fontSize: 10, fontWeight: '600' },
    pinTail: {
        width: 0,
        height: 0,
        borderLeftWidth: 5,
        borderRightWidth: 5,
        borderTopWidth: 8,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        marginTop: -1,
    },
});