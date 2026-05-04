import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    StatusBar,
} from 'react-native';
import { MotiView } from 'moti';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';

import ItineraryTimeline from '../components/ItineraryTimeline';
import { ItinerarySkeleton } from '../components/SkeletonLoader';
import { useTheme } from '../theme/useTheme';
import { DESTINATIONS } from '../data/destinations';
import { getItinerary } from '../data/itineraries';
import { RootStackParams } from '../navigation/AppNavigator';

type RouteParams = RouteProp<RootStackParams, 'Itinerary'>;

export default function ItineraryScreen() {
    const { theme, mode } = useTheme();
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();
    const route = useRoute<RouteParams>();
    const { destinationId } = route.params;

    const [isLoading, setIsLoading] = useState(true);
    const destination = DESTINATIONS.find((d) => d.id === destinationId);
    const itinerary = getItinerary(destinationId);

    // Simulate AI generation delay
    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 1800);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={mode === 'dark' ? 'light-content' : 'dark-content'} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 12, borderBottomColor: theme.border }]}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <Text style={[styles.backIcon, { color: theme.text }]}>←</Text>
                </TouchableOpacity>
                <View style={{ flex: 1 }}>
                    <Text style={[styles.screenLabel, { color: theme.accent }]}>AI ITINERARY</Text>
                    <Text style={[styles.screenTitle, { color: theme.text }]} numberOfLines={1}>
                        {destination?.name}, {destination?.country}
                    </Text>
                </View>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}
            >
                {isLoading ? (
                    <MotiView
                        from={{ opacity: 1 }}
                        animate={{ opacity: 1 }}
                    >
                        {/* AI generating banner */}
                        <MotiView
                            from={{ opacity: 0, translateY: -10 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            transition={{ type: 'timing', duration: 400 }}
                            style={[styles.generatingBanner, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}
                        >
                            <MotiView
                                from={{ rotate: '0deg' }}
                                animate={{ rotate: '360deg' }}
                                transition={{ type: 'timing', duration: 1200, loop: true, repeatReverse: false }}
                                style={styles.spinnerIcon}
                            >
                                <Text style={{ color: theme.accent, fontSize: 16 }}>✦</Text>
                            </MotiView>
                            <Text style={[styles.generatingText, { color: theme.accent }]}>
                                AI is crafting your perfect itinerary...
                            </Text>
                        </MotiView>
                        <ItinerarySkeleton />
                    </MotiView>
                ) : (
                    <MotiView
                        from={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ type: 'timing', duration: 500 }}
                    >
                        {/* Trip summary */}
                        {itinerary && (
                            <View style={styles.summarySection}>
                                <View style={styles.summaryRow}>
                                    <SummaryChip icon="📅" label={`${itinerary.totalDays} days`} theme={theme} />
                                    <SummaryChip icon="💰" label={itinerary.estimatedBudget} theme={theme} />
                                    <SummaryChip icon="🌤" label={itinerary.bestSeason} theme={theme} />
                                </View>
                            </View>
                        )}

                        {itinerary ? (
                            <ItineraryTimeline days={itinerary.days} />
                        ) : (
                            <View style={styles.noData}>
                                <Text style={[styles.noDataText, { color: theme.textSecondary }]}>
                                    Full itinerary coming soon for {destination?.name}
                                </Text>
                            </View>
                        )}
                    </MotiView>
                )}
            </ScrollView>
        </View>
    );
}

function SummaryChip({ icon, label, theme }: { icon: string; label: string; theme: any }) {
    return (
        <View style={[styles.chip, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
            <Text style={styles.chipIcon}>{icon}</Text>
            <Text style={[styles.chipLabel, { color: theme.textSecondary }]}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 14,
        borderBottomWidth: 0.5,
        gap: 12,
    },
    backBtn: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
    },
    backIcon: {
        fontSize: 22,
        fontWeight: '600',
    },
    screenLabel: {
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 2,
        marginBottom: 2,
    },
    screenTitle: {
        fontSize: 18,
        fontWeight: '700',
        letterSpacing: -0.4,
    },
    generatingBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        margin: 20,
        marginBottom: 8,
        padding: 14,
        borderRadius: 14,
        borderWidth: 0.5,
    },
    spinnerIcon: {
        width: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    generatingText: {
        fontSize: 13,
        fontWeight: '500',
    },
    summarySection: {
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 20,
        borderWidth: 0.5,
    },
    chipIcon: { fontSize: 14 },
    chipLabel: { fontSize: 12, fontWeight: '500' },
    noData: {
        padding: 40,
        alignItems: 'center',
    },
    noDataText: {
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 22,
    },
});