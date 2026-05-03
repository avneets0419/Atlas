import React, { useState, useCallback } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { MotiView } from 'moti';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import SwipeCard from '../components/SwipeCard';
import { useTheme } from '../theme/useTheme';
import { useTripStore } from '../store/useTripStore';
import { DESTINATIONS, Destination } from '../data/destinations';
import { RootStackParams } from '../navigation/AppNavigator';

const { width, height } = Dimensions.get('window');
type Nav = StackNavigationProp<RootStackParams, 'Main'>;

export default function DiscoverScreen() {
    const { theme, mode } = useTheme();
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<Nav>();
    const { saveDestination, skipDestination, setActiveDestination, toggleTheme, selectedMood } = useTripStore();

    const [cardStack, setCardStack] = useState<Destination[]>([...DESTINATIONS]);
    const [lastAction, setLastAction] = useState<'save' | 'skip' | null>(null);

    const handleSwipeRight = useCallback((dest: Destination) => {
        saveDestination(dest);
        setLastAction('save');
        setCardStack((prev) => prev.filter((d) => d.id !== dest.id));
    }, []);

    const handleSwipeLeft = useCallback((dest: Destination) => {
        skipDestination(dest.id);
        setLastAction('skip');
        setCardStack((prev) => prev.filter((d) => d.id !== dest.id));
    }, []);

    const handlePress = useCallback((dest: Destination) => {
        setActiveDestination(dest);
        navigation.navigate('TripDetail', { destinationId: dest.id });
    }, []);

    const resetStack = () => {
        setCardStack([...DESTINATIONS]);
        setLastAction(null);
    };

    const visibleCards = cardStack.slice(0, 3); // Only render top 3 for perf

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <StatusBar barStyle={mode === 'dark' ? 'light-content' : 'dark-content'} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
                <View>
                    <Text style={[styles.brandMark, { color: theme.accent }]}>✦ ATLAS</Text>
                    <Text style={[styles.headerTitle, { color: theme.text }]}>Discover</Text>
                    {selectedMood && (
                        <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>
                            {cardStack.length} destinations for you
                        </Text>
                    )}
                </View>
                <TouchableOpacity onPress={toggleTheme} style={[styles.themeToggle, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
                    <Text style={{ fontSize: 16 }}>{mode === 'dark' ? '☀️' : '🌙'}</Text>
                </TouchableOpacity>
            </View>

            {/* Last action feedback */}
            {lastAction && (
                <MotiView
                    from={{ opacity: 0, translateY: -8 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    exit={{ opacity: 0 }}
                    style={[
                        styles.actionFeedback,
                        { backgroundColor: lastAction === 'save' ? theme.successSoft : theme.dangerSoft }
                    ]}
                >
                    <Text style={{ color: lastAction === 'save' ? theme.success : theme.danger, fontSize: 13, fontWeight: '600' }}>
                        {lastAction === 'save' ? '✦ Added to your trips' : '✕ Skipped'}
                    </Text>
                </MotiView>
            )}

            {/* Card deck area */}
            <View style={styles.deckArea}>
                {cardStack.length === 0 ? (
                    <MotiView
                        from={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', damping: 18 }}
                        style={[styles.emptyState, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}
                    >
                        <Text style={styles.emptyEmoji}>✦</Text>
                        <Text style={[styles.emptyTitle, { color: theme.text }]}>All caught up</Text>
                        <Text style={[styles.emptySubtitle, { color: theme.textSecondary }]}>
                            You've explored all destinations
                        </Text>
                        <TouchableOpacity onPress={resetStack} style={[styles.resetBtn, { backgroundColor: theme.accentSoft, borderColor: theme.accent }]}>
                            <Text style={[styles.resetText, { color: theme.accent }]}>Start over →</Text>
                        </TouchableOpacity>
                    </MotiView>
                ) : (
                    visibleCards.map((dest, index) => (
                        <SwipeCard
                            key={dest.id}
                            destination={dest}
                            index={index}
                            isTop={index === 0}
                            onSwipeRight={handleSwipeRight}
                            onSwipeLeft={handleSwipeLeft}
                            onPress={handlePress}
                        />
                    ))
                )}
            </View>

            {/* Hint text */}
            {cardStack.length > 0 && (
                <MotiView
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 800 }}
                    style={styles.hintRow}
                >
                    <Text style={[styles.hintText, { color: theme.danger }]}>← Skip</Text>
                    <Text style={[styles.hintDot, { color: theme.textTertiary }]}>•</Text>
                    <Text style={[styles.hintText, { color: theme.textTertiary }]}>Tap to explore</Text>
                    <Text style={[styles.hintDot, { color: theme.textTertiary }]}>•</Text>
                    <Text style={[styles.hintText, { color: theme.accent }]}>Save →</Text>
                </MotiView>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        paddingHorizontal: 24,
        paddingBottom: 12,
    },
    brandMark: {
        fontSize: 11,
        fontWeight: '600',
        letterSpacing: 3,
        marginBottom: 4,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 13,
        marginTop: 2,
    },
    themeToggle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 0.5,
        marginTop: 28,
    },
    actionFeedback: {
        marginHorizontal: 24,
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 8,
    },
    deckArea: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyState: {
        width: width - 60,
        padding: 40,
        borderRadius: 24,
        alignItems: 'center',
        borderWidth: 1,
    },
    emptyEmoji: {
        fontSize: 40,
        color: '#C8A96E',
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 24,
    },
    resetBtn: {
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
    },
    resetText: {
        fontSize: 14,
        fontWeight: '600',
    },
    hintRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        paddingBottom: 16,
    },
    hintText: { fontSize: 13, fontWeight: '500' },
    hintDot: { fontSize: 6 },
});