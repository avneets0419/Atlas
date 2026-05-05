import React, { useRef } from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    Animated,
    StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView } from 'moti';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

import { useTheme } from '../theme/useTheme';
import { useTripStore } from '../store/useTripStore';
import { DESTINATIONS } from '../data/destinations';
import { RootStackParams } from '../navigation/AppNavigator';

type RouteParams = RouteProp<RootStackParams, 'TripDetail'>;

const { width, height } = Dimensions.get('window');
const HEADER_HEIGHT = height * 0.5;
const PARALLAX_FACTOR = 0.4;

export default function TripDetailScreen() {
    const { theme, mode } = useTheme();
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<any>();
    const route = useRoute<RouteParams>();

    const { destinationId } = route.params;
    const destination = DESTINATIONS.find((d) => d.id === destinationId);
    const { saveDestination, unsaveDestination, isSaved } = useTripStore();

    const scrollY = useRef(new Animated.Value(0)).current;
    const saved = destination ? isSaved(destination.id) : false;

    if (!destination) return null;

    const imageTranslate = scrollY.interpolate({
        inputRange: [-100, 0, HEADER_HEIGHT],
        outputRange: [-40, 0, HEADER_HEIGHT * PARALLAX_FACTOR],
        extrapolate: 'clamp',
    });

    const headerOpacity = scrollY.interpolate({
        inputRange: [HEADER_HEIGHT - 100, HEADER_HEIGHT - 40],
        outputRange: [0, 1],
        extrapolate: 'clamp',
    });

    const handleSaveToggle = () => {
        if (saved) unsaveDestination(destination.id);
        else saveDestination(destination);
    };

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <StatusBar barStyle="light-content" />

            {/* Floating header (appears on scroll) */}
            <Animated.View
                style={[
                    styles.floatingHeader,
                    {
                        opacity: headerOpacity,
                        backgroundColor: theme.surface,
                        borderBottomColor: theme.border,
                        paddingTop: insets.top,
                    },
                ]}
            >
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.floatBackBtn}>
                    <Text style={[styles.floatBackIcon, { color: theme.text }]}>←</Text>
                </TouchableOpacity>
                <Text style={[styles.floatingTitle, { color: theme.text }]}>{destination.name}</Text>
            </Animated.View>

            <Animated.ScrollView
                onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
                    useNativeDriver: true,
                })}
                scrollEventThrottle={16}
                showsVerticalScrollIndicator={false}
            >
                {/* Parallax Hero */}
                <View style={[styles.heroContainer, { height: HEADER_HEIGHT }]}>
                    <Animated.View
                        style={[
                            styles.heroImageWrapper,
                            { transform: [{ translateY: imageTranslate }] },
                        ]}
                    >
                        <Image
                            source={{ uri: destination.image }}
                            style={styles.heroImage}
                            resizeMode="cover"
                        />
                    </Animated.View>

                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.2)', 'rgba(0,0,0,0.75)']}
                        style={StyleSheet.absoluteFillObject}
                        locations={[0.4, 0.7, 1]}
                    />

                    {/* Back button on hero */}
                    <View style={[styles.heroControls, { paddingTop: insets.top + 12 }]}>
                        <TouchableOpacity
                            onPress={() => navigation.goBack()}
                            style={styles.heroBackBtn}
                        >
                            <Text style={styles.heroBackIcon}>←</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleSaveToggle} style={styles.heroSaveBtn}>
                            <Text style={[styles.heroSaveIcon, { color: saved ? '#C8A96E' : '#fff' }]}>
                                {saved ? '✦' : '✧'}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Hero title */}
                    <View style={styles.heroBottom}>
                        <MotiView
                            from={{ opacity: 0, translateY: 16 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 500, delay: 100 }}
                        >
                            <Text style={styles.heroCountry}>{destination.country}</Text>
                            <Text style={styles.heroName}>{destination.name}</Text>
                            <Text style={styles.heroTagline}>{destination.tagline}</Text>
                        </MotiView>
                    </View>
                </View>

                {/* Content */}
                <View style={[styles.content, { backgroundColor: theme.background }]}>

                    {/* Quick stats */}
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'spring', damping: 18, delay: 200 }}
                        style={styles.statsRow}
                    >
                        <StatChip icon="⭐" value={`${destination.rating}`} label="Rating" theme={theme} />
                        <StatChip icon="🌡" value={destination.temperature} label="Temp" theme={theme} />
                        <StatChip icon="📅" value={destination.duration} label="Duration" theme={theme} />
                    </MotiView>

                    {/* Moods */}
                    <MotiView
                        from={{ opacity: 0, translateY: 16 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 400, delay: 300 }}
                        style={styles.section}
                    >
                        <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>VIBE</Text>
                        <View style={styles.moodRow}>
                            {destination.moods.map((mood) => (
                                <View key={mood} style={[styles.moodChip, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}>
                                    <Text style={[styles.moodChipText, { color: theme.accent }]}>
                                        {mood.charAt(0).toUpperCase() + mood.slice(1)}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </MotiView>

                    {/* Highlights */}
                    <MotiView
                        from={{ opacity: 0, translateY: 16 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'timing', duration: 400, delay: 400 }}
                        style={styles.section}
                    >
                        <Text style={[styles.sectionTitle, { color: theme.textTertiary }]}>TOP EXPERIENCES</Text>
                        {destination.highlights.map((h, i) => (
                            <MotiView
                                key={h}
                                from={{ opacity: 0, translateX: -12 }}
                                animate={{ opacity: 1, translateX: 0 }}
                                transition={{ type: 'timing', duration: 350, delay: 450 + i * 70 }}
                                style={[styles.highlightRow, { borderBottomColor: theme.borderSubtle }]}
                            >
                                <View style={[styles.highlightBullet, { backgroundColor: theme.accent }]} />
                                <Text style={[styles.highlightText, { color: theme.text }]}>{h}</Text>
                            </MotiView>
                        ))}
                    </MotiView>

                    {/* Action buttons */}
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ type: 'spring', damping: 16, delay: 500 }}
                        style={styles.actionSection}
                    >
                        <TouchableOpacity
                            onPress={() => navigation.navigate('Itinerary', { destinationId: destination.id })}
                            style={[styles.primaryBtn, { backgroundColor: theme.accent }]}
                        >
                            <Text style={styles.primaryBtnText}>View AI Itinerary ✦</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => navigation.navigate('Map', { destinationId: destination.id })}
                            style={[styles.secondaryBtn, { borderColor: theme.border, backgroundColor: theme.surfaceElevated }]}
                        >
                            <Text style={[styles.secondaryBtnText, { color: theme.text }]}>Explore on Map →</Text>
                        </TouchableOpacity>
                    </MotiView>
                </View>
            </Animated.ScrollView>
        </View>
    );
}

function StatChip({ icon, value, label, theme }: any) {
    return (
        <View style={[styles.statChip, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
            <Text style={styles.statIcon}>{icon}</Text>
            <Text style={[styles.statValue, { color: theme.text }]}>{value}</Text>
            <Text style={[styles.statLabel, { color: theme.textTertiary }]}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    floatingHeader: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 14,
        borderBottomWidth: 0.5,
        gap: 14,
    },
    floatBackBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
    floatBackIcon: { fontSize: 22, fontWeight: '600' },
    floatingTitle: { fontSize: 17, fontWeight: '700', letterSpacing: -0.3 },

    heroContainer: { position: 'relative', overflow: 'hidden' },
    heroImageWrapper: {
        position: 'absolute',
        top: -60,
        left: 0,
        right: 0,
        bottom: -60,
    },
    heroImage: { width: '100%', height: '100%' },
    heroControls: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    heroBackBtn: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: 'rgba(0,0,0,0.4)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroBackIcon: { color: '#fff', fontSize: 20, fontWeight: '600' },
    heroSaveBtn: {
        width: 42,
        height: 42,
        borderRadius: 21,
        backgroundColor: 'rgba(0,0,0,0.4)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroSaveIcon: { fontSize: 20 },
    heroBottom: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingBottom: 28,
    },
    heroCountry: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 2,
        textTransform: 'uppercase',
        marginBottom: 6,
    },
    heroName: {
        color: '#FFFFFF',
        fontSize: 38,
        fontWeight: '700',
        letterSpacing: -1,
        lineHeight: 42,
        marginBottom: 8,
    },
    heroTagline: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 15,
        lineHeight: 22,
    },

    content: { paddingBottom: 60 },
    statsRow: {
        flexDirection: 'row',
        paddingHorizontal: 20,
        paddingTop: 20,
        gap: 10,
    },
    statChip: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 14,
        borderRadius: 16,
        borderWidth: 0.5,
        gap: 4,
    },
    statIcon: { fontSize: 18 },
    statValue: { fontSize: 15, fontWeight: '700' },
    statLabel: { fontSize: 11 },

    section: {
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 2,
        marginBottom: 12,
    },
    moodRow: { flexDirection: 'row', gap: 8 },
    moodChip: {
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 20,
        borderWidth: 1,
    },
    moodChipText: { fontSize: 13, fontWeight: '600' },

    highlightRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        paddingVertical: 14,
        borderBottomWidth: 0.5,
    },
    highlightBullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    highlightText: { fontSize: 15, fontWeight: '500' },

    actionSection: {
        paddingHorizontal: 24,
        paddingTop: 28,
        gap: 12,
    },
    primaryBtn: {
        paddingVertical: 17,
        borderRadius: 16,
        alignItems: 'center',
    },
    primaryBtnText: {
        color: '#0A0A0F',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.2,
    },
    secondaryBtn: {
        paddingVertical: 17,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 0.5,
    },
    secondaryBtnText: {
        fontSize: 16,
        fontWeight: '600',
    },
});