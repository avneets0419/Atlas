import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MotiView } from 'moti';
import { ItineraryDay, Activity } from '../data/itineraries';
import { useTheme } from '../theme/useTheme';

const TYPE_ICONS: Record<Activity['type'], string> = {
    food: '🍽',
    sightseeing: '👁',
    transport: '✈',
    accommodation: '🏨',
    experience: '✦',
};

const TYPE_COLORS: Record<Activity['type'], string> = {
    food: '#C8A96E',
    sightseeing: '#6E9CC8',
    transport: '#9896A4',
    accommodation: '#A56EC8',
    experience: '#6EC8A5',
};

function ActivityItem({ activity, index }: { activity: Activity; index: number }) {
    const { theme } = useTheme();
    const accentColor = TYPE_COLORS[activity.type];

    return (
        <MotiView
            from={{ opacity: 0, translateX: -16 }}
            animate={{ opacity: 1, translateX: 0 }}
            transition={{ type: 'timing', duration: 400, delay: index * 80 }}
            style={styles.activityItem}
        >
            {/* Timeline line + dot */}
            <View style={styles.timelineLeft}>
                <Text style={[styles.timeText, { color: theme.textTertiary }]}>{activity.time}</Text>
                <View style={styles.dotLine}>
                    <View style={[styles.dot, { backgroundColor: accentColor }]} />
                    {index < 99 && (
                        <View style={[styles.line, { backgroundColor: theme.borderSubtle }]} />
                    )}
                </View>
            </View>

            {/* Activity content */}
            <View style={[styles.activityCard, { backgroundColor: theme.surfaceElevated, borderColor: theme.border }]}>
                <View style={styles.activityHeader}>
                    <View style={[styles.typeIcon, { backgroundColor: `${accentColor}18` }]}>
                        <Text style={styles.typeIconText}>{TYPE_ICONS[activity.type]}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={[styles.activityTitle, { color: theme.text }]}>{activity.title}</Text>
                        <Text style={[styles.activityDuration, { color: theme.textTertiary }]}>
                            {activity.duration} · {activity.cost}
                        </Text>
                    </View>
                </View>
                <Text style={[styles.activityDesc, { color: theme.textSecondary }]}>
                    {activity.description}
                </Text>
            </View>
        </MotiView>
    );
}

function DayCard({ day, dayIndex }: { day: ItineraryDay; dayIndex: number }) {
    const { theme } = useTheme();

    return (
        <MotiView
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ type: 'spring', damping: 18, delay: dayIndex * 120 }}
            style={[styles.dayCard, { backgroundColor: theme.surface, borderColor: theme.border }]}
        >
            {/* Day header */}
            <View style={styles.dayHeader}>
                <View style={[styles.dayBadge, { backgroundColor: theme.accentSoft }]}>
                    <Text style={[styles.dayBadgeText, { color: theme.accent }]}>Day {day.day}</Text>
                </View>
                <View>
                    <Text style={[styles.dayTitle, { color: theme.text }]}>{day.title}</Text>
                    <Text style={[styles.dayTheme, { color: theme.textSecondary }]}>{day.theme}</Text>
                </View>
            </View>

            {/* Activities */}
            <View style={styles.activitiesList}>
                {day.activities.map((activity, idx) => (
                    <ActivityItem key={activity.id} activity={activity} index={idx} />
                ))}
            </View>
        </MotiView>
    );
}

export default function ItineraryTimeline({ days }: { days: ItineraryDay[] }) {
    return (
        <View style={styles.container}>
            {days.map((day, index) => (
                <DayCard key={day.day} day={day} dayIndex={index} />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingBottom: 40,
        gap: 14,
    },
    dayCard: {
        borderRadius: 20,
        padding: 18,
        borderWidth: 0.5,
    },
    dayHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
        marginBottom: 20,
    },
    dayBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    dayBadgeText: {
        fontSize: 13,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    dayTitle: {
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: -0.3,
    },
    dayTheme: {
        fontSize: 12,
        marginTop: 2,
    },
    activitiesList: {
        gap: 0,
    },
    activityItem: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 12,
    },
    timelineLeft: {
        width: 44,
        alignItems: 'center',
    },
    timeText: {
        fontSize: 11,
        fontWeight: '500',
        marginBottom: 6,
    },
    dotLine: {
        flex: 1,
        alignItems: 'center',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    line: {
        width: 1.5,
        flex: 1,
        marginTop: 4,
        minHeight: 20,
    },
    activityCard: {
        flex: 1,
        borderRadius: 14,
        padding: 14,
        borderWidth: 0.5,
    },
    activityHeader: {
        flexDirection: 'row',
        gap: 10,
        alignItems: 'flex-start',
        marginBottom: 6,
    },
    typeIcon: {
        width: 32,
        height: 32,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    typeIconText: {
        fontSize: 14,
    },
    activityTitle: {
        fontSize: 14,
        fontWeight: '600',
        letterSpacing: -0.2,
        flex: 1,
    },
    activityDuration: {
        fontSize: 11,
        marginTop: 2,
    },
    activityDesc: {
        fontSize: 13,
        lineHeight: 18,
    },
});