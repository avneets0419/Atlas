import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { MotiView } from 'moti';
import { useTheme } from '../theme/useTheme';

interface SkeletonProps {
    width?: number | string;
    height?: number;
    borderRadius?: number;
    style?: ViewStyle;
}

export function SkeletonBox({ width = '100%', height = 20, borderRadius = 8, style }: SkeletonProps) {
    const { theme, mode } = useTheme();

    const baseColor = mode === 'dark' ? '#1C1C26' : '#E8E5DE';
    const shimmerColor = mode === 'dark' ? '#2A2A3A' : '#F0EDE6';

    return (
        <MotiView
            from={{ backgroundColor: baseColor }}
            animate={{ backgroundColor: shimmerColor }}
            transition={{
                type: 'timing',
                duration: 750,
                loop: true,
                repeatReverse: true,
            }}
            style={[{ width: width as any, height, borderRadius }, style]}
        />
    );
}

export function ItinerarySkeleton() {
    const { theme } = useTheme();

    return (
        <View style={styles.container}>
            {/* Header skeleton */}
            <View style={styles.headerSection}>
                <SkeletonBox width="60%" height={28} borderRadius={10} style={{ marginBottom: 10 }} />
                <SkeletonBox width="40%" height={16} borderRadius={8} style={{ marginBottom: 8 }} />
                <SkeletonBox width="50%" height={14} borderRadius={8} />
            </View>

            {/* Day cards skeleton */}
            {[1, 2, 3].map((i) => (
                <View key={i} style={[styles.dayCard, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
                    <View style={styles.dayHeader}>
                        <SkeletonBox width={60} height={20} borderRadius={6} />
                        <SkeletonBox width="45%" height={16} borderRadius={6} />
                    </View>

                    {[1, 2, 3].map((j) => (
                        <View key={j} style={styles.activityRow}>
                            <SkeletonBox width={40} height={12} borderRadius={4} style={{ marginRight: 12 }} />
                            <View style={{ flex: 1, gap: 6 }}>
                                <SkeletonBox height={15} borderRadius={6} />
                                <SkeletonBox width="70%" height={12} borderRadius={5} />
                            </View>
                        </View>
                    ))}
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: 12,
    },
    headerSection: {
        marginBottom: 24,
    },
    dayCard: {
        borderRadius: 16,
        padding: 18,
        marginBottom: 14,
        borderWidth: 0.5,
    },
    dayHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    activityRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 14,
    },
});