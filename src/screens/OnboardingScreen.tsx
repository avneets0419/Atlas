import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MotiView, MotiText } from 'moti';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { useTheme } from '../theme/useTheme';
import { useTripStore } from '../store/useTripStore';
import { Mood } from '../data/destinations';
import { RootStackParams } from '../navigation/AppNavigator';

const { width } = Dimensions.get('window');

type Nav = StackNavigationProp<RootStackParams, 'Onboarding'>;

interface MoodOption {
    id: Mood;
    emoji: string;
    label: string;
    subtitle: string;
}

const MOODS: MoodOption[] = [
    {
        id: 'adventure',
        emoji: '⛰',
        label: 'Adventure',
        subtitle: 'Trek, climb, discover',
    },
    {
        id: 'relaxed',
        emoji: '🌊',
        label: 'Relaxed',
        subtitle: 'Unwind, breathe, drift',
    },
    {
        id: 'cultural',
        emoji: '🏛',
        label: 'Cultural',
        subtitle: 'History, art, stories',
    },
    {
        id: 'luxury',
        emoji: '✦',
        label: 'Luxury',
        subtitle: 'Indulge, savour, shine',
    },
];

export default function OnboardingScreen() {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();
    const navigation = useNavigation<Nav>();
    const { setSelectedMood, setHasOnboarded } = useTripStore();
    const [selected, setSelected] = useState<Mood | null>(null);

    const handleContinue = () => {
        if (!selected) return;
        setSelectedMood(selected);
        setHasOnboarded(true);
        navigation.replace('Main');
    };

    return (
        <View style={[styles.container, { backgroundColor: '#0A0A0F' }]}>
            <StatusBar barStyle="light-content" />

            {/* Background blobs for glassmorphism depth */}
            <View style={styles.blob1} />
            <View style={styles.blob2} />
            <View style={styles.blob3} />

            {/* Header */}
            <MotiView
                from={{ opacity: 0, translateY: -20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 600, delay: 100 }}
                style={[styles.header, { paddingTop: insets.top + 24 }]}
            >
                <Text style={styles.brandMark}>✦ ATLAS</Text>
                <MotiText
                    from={{ opacity: 0, translateY: 16 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{ type: 'timing', duration: 600, delay: 300 }}
                    style={styles.title}
                >
                    How do you{'\n'}want to travel?
                </MotiText>
                <MotiText
                    from={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ type: 'timing', duration: 600, delay: 500 }}
                    style={styles.subtitle}
                >
                    Your AI travel planner adapts to your mood
                </MotiText>
            </MotiView>

            {/* Mood Grid */}
            <View style={styles.moodGrid}>
                {MOODS.map((mood, index) => {
                    const isSelected = selected === mood.id;
                    return (
                        <MotiView
                            key={mood.id}
                            from={{ opacity: 0, translateY: 30, scale: 0.92 }}
                            animate={{ opacity: 1, translateY: 0, scale: 1 }}
                            transition={{
                                type: 'spring',
                                damping: 18,
                                stiffness: 150,
                                delay: 400 + index * 100,
                            }}
                            style={styles.moodCardWrapper}
                        >
                            <TouchableOpacity
                                onPress={() => setSelected(mood.id)}
                                activeOpacity={0.85}
                                style={[
                                    styles.moodCard,
                                    isSelected && styles.moodCardSelected,
                                ]}
                            >
                                {/* Glass inner layer */}
                                <LinearGradient
                                    colors={
                                        isSelected
                                            ? ['rgba(200,169,110,0.18)', 'rgba(200,169,110,0.06)']
                                            : ['rgba(255,255,255,0.10)', 'rgba(255,255,255,0.03)']
                                    }
                                    style={styles.glassGradient}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                >
                                    {/* Top shimmer line */}
                                    <View style={styles.shimmerLine} />

                                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                                    <Text style={[
                                        styles.moodLabel,
                                        isSelected && { color: '#C8A96E' }
                                    ]}>
                                        {mood.label}
                                    </Text>
                                    <Text style={styles.moodSubtitle}>{mood.subtitle}</Text>

                                    {isSelected && (
                                        <MotiView
                                            from={{ opacity: 0, scale: 0.5 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ type: 'spring', damping: 15 }}
                                            style={styles.selectedDot}
                                        />
                                    )}
                                </LinearGradient>
                            </TouchableOpacity>
                        </MotiView>
                    );
                })}
            </View>

            {/* CTA */}
            <View style={[styles.ctaContainer, { paddingBottom: insets.bottom + 24 }]}>
                <TouchableOpacity
                    onPress={handleContinue}
                    disabled={!selected}
                    activeOpacity={0.85}
                    style={styles.ctaButton}
                >
                    <LinearGradient
                        colors={selected ? ['#C8A96E', '#A08040'] : ['#1E1E1E', '#141414']}
                        style={styles.ctaGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Text style={[styles.ctaText, { color: selected ? '#0A0A0F' : '#444' }]}>
                            {selected
                                ? `Explore ${selected.charAt(0).toUpperCase() + selected.slice(1)} →`
                                : 'Select a mood to continue'}
                        </Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    // Coloured blobs behind the glass cards
    blob1: {
        position: 'absolute',
        top: -60,
        right: -60,
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: 'rgba(200,169,110,0.12)',
    },
    blob2: {
        position: 'absolute',
        top: '35%',
        left: -100,
        width: 320,
        height: 320,
        borderRadius: 160,
        backgroundColor: 'rgba(110,156,200,0.10)',
    },
    blob3: {
        position: 'absolute',
        bottom: -80,
        right: -60,
        width: 260,
        height: 260,
        borderRadius: 130,
        backgroundColor: 'rgba(110,200,165,0.08)',
    },

    header: {
        paddingHorizontal: 28,
        paddingBottom: 32,
    },
    brandMark: {
        color: '#C8A96E',
        fontSize: 12,
        fontWeight: '600',
        letterSpacing: 3,
        marginBottom: 20,
    },
    title: {
        color: '#F0EFE8',
        fontSize: 36,
        fontWeight: '300',
        lineHeight: 44,
        letterSpacing: -0.5,
        marginBottom: 10,
    },
    subtitle: {
        color: '#9896A4',
        fontSize: 15,
        fontWeight: '400',
        lineHeight: 22,
    },

    moodGrid: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: 20,
        gap: 12,
        alignContent: 'center',
    },
    moodCardWrapper: {
        width: (width - 52) / 2,
    },
    moodCard: {
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.10)',
        // Simulate backdrop blur with a dark base
        backgroundColor: 'rgba(255,255,255,0.08)',
    },
    moodCardSelected: {
        borderColor: 'rgba(200,169,110,0.6)',
        backgroundColor: 'rgba(200,169,110,0.12)',
    },
    glassGradient: {
        padding: 22,
        minHeight: 150,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(10,10,15,0.45)',
    },
    shimmerLine: {
        position: 'absolute',
        top: 0,
        left: 16,
        right: 16,
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.18)',
        borderRadius: 1,
    },
    moodEmoji: {
        fontSize: 32,
        marginBottom: 12,
    },
    moodLabel: {
        color: '#F0EFE8',
        fontSize: 17,
        fontWeight: '600',
        letterSpacing: -0.3,
        marginBottom: 4,
    },
    moodSubtitle: {
        color: 'rgba(240,239,232,0.5)',
        fontSize: 12,
        fontWeight: '400',
    },
    selectedDot: {
        position: 'absolute',
        top: 14,
        right: 14,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#C8A96E',
    },

    ctaContainer: {
        paddingHorizontal: 24,
    },
    ctaButton: {
        borderRadius: 16,
        overflow: 'hidden',
    },
    ctaGradient: {
        paddingVertical: 18,
        paddingHorizontal: 24,
        alignItems: 'center',
    },
    ctaText: {
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 0.2,
    },
});