import React, { useCallback } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
} from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    interpolate,
    Extrapolate,
} from 'react-native-reanimated';
import { runOnJS } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';

import { Destination } from '../data/destinations';
import { useTheme } from '../theme/useTheme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CARD_WIDTH = SCREEN_WIDTH - 40;
const CARD_HEIGHT = SCREEN_HEIGHT * 0.62;
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.3;
const ROTATION_FACTOR = 12;

interface SwipeCardProps {
    destination: Destination;
    index: number;
    onSwipeRight: (destination: Destination) => void;
    onSwipeLeft: (destination: Destination) => void;
    onPress: (destination: Destination) => void;
    isTop: boolean;
}

export default function SwipeCard({
    destination,
    index,
    onSwipeRight,
    onSwipeLeft,
    onPress,
    isTop,
}: SwipeCardProps) {
    const { theme } = useTheme();

    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const startX = useSharedValue(0);
    const startY = useSharedValue(0);

    // ✅ New Gesture API — replaces useAnimatedGestureHandler + PanGestureHandler
    const panGesture = Gesture.Pan()
        .onBegin(() => {
            startX.value = translateX.value;
            startY.value = translateY.value;
        })
        .onUpdate((event) => {
            translateX.value = startX.value + event.translationX;
            translateY.value = startY.value + event.translationY * 0.3;
        })
        .onEnd(() => {
            const shouldSwipeRight = translateX.value > SWIPE_THRESHOLD;
            const shouldSwipeLeft = translateX.value < -SWIPE_THRESHOLD;

            if (shouldSwipeRight) {
                translateX.value = withTiming(SCREEN_WIDTH * 1.5, { duration: 280 });
                translateY.value = withTiming(translateY.value + 80, { duration: 280 });
                runOnJS(onSwipeRight)(destination); // ✅ runOnJS(fn)(args)
            } else if (shouldSwipeLeft) {
                translateX.value = withTiming(-SCREEN_WIDTH * 1.5, { duration: 280 });
                translateY.value = withTiming(translateY.value + 80, { duration: 280 });
                runOnJS(onSwipeLeft)(destination);
            } else {
                translateX.value = withSpring(0, { damping: 18, stiffness: 200 });
                translateY.value = withSpring(0, { damping: 18, stiffness: 200 });
            }
        })

    const triggerSwipeRight = useCallback(() => {
        translateX.value = withTiming(SCREEN_WIDTH * 1.5, { duration: 300 });
        setTimeout(() => onSwipeRight(destination), 300);
    }, []);

    const triggerSwipeLeft = useCallback(() => {
        translateX.value = withTiming(-SCREEN_WIDTH * 1.5, { duration: 300 });
        setTimeout(() => onSwipeLeft(destination), 300);
    }, []);

    const cardStyle = useAnimatedStyle(() => {
        const rotate = interpolate(
            translateX.value,
            [-SCREEN_WIDTH / 2, 0, SCREEN_WIDTH / 2],
            [-ROTATION_FACTOR, 0, ROTATION_FACTOR],
            Extrapolate.CLAMP
        );
        const scale = index === 0 ? 1 : interpolate(index, [1, 2], [0.95, 0.90]);
        const stackTranslateY = index === 0 ? translateY.value : index * 12;

        return {
            transform: [
                { translateX: translateX.value },
                { translateY: stackTranslateY },
                { rotate: `${rotate}deg` },
                { scale },
            ],
        };
    });

    const likeStyle = useAnimatedStyle(() => ({
        opacity: interpolate(translateX.value, [0, SWIPE_THRESHOLD * 0.6], [0, 1], Extrapolate.CLAMP),
    }));

    const nopeStyle = useAnimatedStyle(() => ({
        opacity: interpolate(translateX.value, [-SWIPE_THRESHOLD * 0.6, 0], [1, 0], Extrapolate.CLAMP),
    }));

    return (
        <Animated.View style={[styles.cardContainer, cardStyle, { zIndex: 10 - index }]}>
            {isTop ? (
                // ✅ GestureDetector replaces PanGestureHandler wrapper
                <GestureDetector gesture={panGesture}>
                    <Animated.View style={styles.card}>
                        <CardContent
                            destination={destination}
                            likeStyle={likeStyle}
                            nopeStyle={nopeStyle}
                            onPress={() => onPress(destination)}
                            onSwipeLeft={triggerSwipeLeft}
                            onSwipeRight={triggerSwipeRight}
                            theme={theme}
                        />
                    </Animated.View>
                </GestureDetector>
            ) : (
                <View style={styles.card}>
                    <CardContent
                        destination={destination}
                        likeStyle={likeStyle}
                        nopeStyle={nopeStyle}
                        onPress={() => onPress(destination)}
                        onSwipeLeft={triggerSwipeLeft}
                        onSwipeRight={triggerSwipeRight}
                        theme={theme}
                    />
                </View>
            )}
        </Animated.View>
    );
}

function CardContent({
    destination,
    likeStyle,
    nopeStyle,
    onPress,
    onSwipeLeft,
    onSwipeRight,
    theme,
}: any) {
    return (
        <TouchableOpacity activeOpacity={0.95} onPress={onPress} style={styles.cardInner}>
            <Image
                source={{ uri: destination.image }}
                style={styles.cardImage}
                resizeMode="cover"
            />
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.85)']}
                style={StyleSheet.absoluteFillObject}
                locations={[0.35, 0.65, 1]}
            />
            <Animated.View style={[styles.likeOverlay, likeStyle]}>
                <Text style={styles.likeText}>SAVE ✦</Text>
            </Animated.View>
            <Animated.View style={[styles.nopeOverlay, nopeStyle]}>
                <Text style={styles.nopeText}>SKIP</Text>
            </Animated.View>
            <View style={styles.topBadges}>
                <View style={[styles.badge, { backgroundColor: 'rgba(0,0,0,0.45)' }]}>
                    <Text style={styles.badgeText}>⭐ {destination.rating}</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: 'rgba(0,0,0,0.45)' }]}>
                    <Text style={styles.badgeText}>{destination.temperature}</Text>
                </View>
            </View>
            <View style={styles.cardBottom}>
                <Text style={styles.destinationName}>{destination.name}</Text>
                <Text style={styles.destinationCountry}>{destination.country}</Text>
                <Text style={styles.destinationTagline}>{destination.tagline}</Text>
                <View style={styles.highlights}>
                    {destination.highlights.slice(0, 2).map((h: string) => (
                        <View key={h} style={styles.highlightChip}>
                            <Text style={styles.highlightText}>{h}</Text>
                        </View>
                    ))}
                    <View style={[styles.highlightChip, { backgroundColor: 'rgba(200,169,110,0.2)', borderColor: 'rgba(200,169,110,0.4)' }]}>
                        <Text style={[styles.highlightText, { color: '#C8A96E' }]}>{destination.duration}</Text>
                    </View>
                </View>
                <View style={styles.actionRow}>
                    <TouchableOpacity onPress={onSwipeLeft} style={[styles.actionBtn, styles.skipBtn]}>
                        <Text style={styles.skipIcon}>✕</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={onSwipeRight} style={[styles.actionBtn, styles.saveBtn]}>
                        <Text style={styles.saveIcon}>✦</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        position: 'absolute',
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
    },
    card: {
        flex: 1,
        borderRadius: 24,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 12,
    },
    cardInner: { flex: 1 },
    cardImage: {
        ...StyleSheet.absoluteFillObject,
        width: '100%',
        height: '100%',
    },
    likeOverlay: {
        position: 'absolute',
        top: 48,
        left: 24,
        borderWidth: 3,
        borderColor: '#4CAF7D',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 6,
        transform: [{ rotate: '-15deg' }],
    },
    likeText: { color: '#4CAF7D', fontSize: 20, fontWeight: '800', letterSpacing: 2 },
    nopeOverlay: {
        position: 'absolute',
        top: 48,
        right: 24,
        borderWidth: 3,
        borderColor: '#E85D4A',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 6,
        transform: [{ rotate: '15deg' }],
    },
    nopeText: { color: '#E85D4A', fontSize: 20, fontWeight: '800', letterSpacing: 2 },
    topBadges: {
        position: 'absolute',
        top: 20,
        right: 16,
        gap: 8,
        flexDirection: 'row',
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        borderWidth: 0.5,
        borderColor: 'rgba(255,255,255,0.15)',
    },
    badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
    cardBottom: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
    },
    destinationName: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: '700',
        letterSpacing: -0.8,
        lineHeight: 36,
    },
    destinationCountry: {
        color: 'rgba(255,255,255,0.6)',
        fontSize: 14,
        fontWeight: '500',
        marginTop: 2,
        marginBottom: 8,
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    destinationTagline: {
        color: 'rgba(255,255,255,0.75)',
        fontSize: 14,
        lineHeight: 20,
        marginBottom: 14,
    },
    highlights: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 6,
        marginBottom: 20,
    },
    highlightChip: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.12)',
        borderWidth: 0.5,
        borderColor: 'rgba(255,255,255,0.2)',
    },
    highlightText: { color: 'rgba(255,255,255,0.85)', fontSize: 12, fontWeight: '500' },
    actionRow: { flexDirection: 'row', justifyContent: 'center', gap: 24 },
    actionBtn: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
    },
    skipBtn: { backgroundColor: 'rgba(232,93,74,0.2)', borderWidth: 1.5, borderColor: '#E85D4A' },
    saveBtn: { backgroundColor: 'rgba(200,169,110,0.2)', borderWidth: 1.5, borderColor: '#C8A96E' },
    skipIcon: { color: '#E85D4A', fontSize: 22, fontWeight: '700' },
    saveIcon: { color: '#C8A96E', fontSize: 22, fontWeight: '700' },
});