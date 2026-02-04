import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';
import { MotiView, AnimatePresence } from 'moti';
import { LayoutGrid, RefreshCw, Layers } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming, Easing, cancelAnimation } from 'react-native-reanimated';

const SHELF_SIZE = 12; // 3x4 grid for simplification on mobile
const { width } = Dimensions.get('window');
// Calculate item size based on width
// 4 columns, padding 16*2, gap 8 * 3
const ITEM_SIZE = (width - 32 - 16 * 3) / 4;

const INITIAL_ITEMS = [
    { id: '1', name: 'Shoes', color: '#F472B6' },
    { id: '2', name: 'Hats', color: '#60A5FA' },
    { id: '3', name: 'Bags', color: '#34D399' },
    { id: '4', name: 'Tech', color: '#A78BFA' },
    { id: '5', name: 'Socks', color: '#FBBF24' },
    { id: '6', name: 'Promo', color: '#EC4899' },
    { id: '7', name: 'Winter', color: '#93C5FD' },
    { id: '8', name: 'Summer', color: '#FCD34D' },
    null, null, null, null
];

export default function Arrangement() {
    const [items, setItems] = useState(INITIAL_ITEMS);
    const [optimizing, setOptimizing] = useState(false);
    const spinValue = useSharedValue(0);

    const spinStyle = useAnimatedStyle(() => {
        return {
            transform: [{ rotate: `${spinValue.value}deg` }],
        };
    });

    const optimizeShelf = () => {
        setOptimizing(true);
        spinValue.value = withRepeat(withTiming(360, { duration: 1000, easing: Easing.linear }), -1);

        setTimeout(() => {
            const filled = items.filter(x => x !== null);
            const shuffled = [...filled].sort(() => Math.random() - 0.5);
            const newItems = [...shuffled, ...Array(SHELF_SIZE - filled.length).fill(null)];
            setItems(newItems);
            setOptimizing(false);
            cancelAnimation(spinValue);
            spinValue.value = 0;
        }, 1500);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={{ flex: 1 }}>
                    <Text style={styles.title}>Shelf Optimizer</Text>
                    <Text style={styles.subtitle}>AI heatmap visualization</Text>
                </View>
                <Pressable
                    style={[styles.optimizeButton, optimizing && { opacity: 0.7 }]}
                    onPress={optimizeShelf}
                    disabled={optimizing}
                >
                    <Animated.View style={spinStyle}>
                        <RefreshCw size={16} color="white" />
                    </Animated.View>
                    <Text style={styles.buttonText}>{optimizing ? '...' : 'Run AI'}</Text>
                </Pressable>
            </View>

            <View style={styles.glassPanel}>
                <View style={styles.legend}>
                    <View style={styles.legendItem}>
                        <View style={[styles.dot, { backgroundColor: '#EC4899' }]} />
                        <Text style={styles.legendText}>High Traffic</Text>
                    </View>
                    <View style={styles.legendItem}>
                        <View style={[styles.dot, { backgroundColor: '#34D399' }]} />
                        <Text style={styles.legendText}>High Margin</Text>
                    </View>
                </View>

                <View style={styles.grid}>
                    <AnimatePresence>
                        {items.map((item, index) => (
                            <MotiView
                                key={item ? item.id : `empty-${index}`}
                                layout={Layout}
                                from={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ type: 'spring', damping: 15 }}
                                style={[
                                    styles.gridItem,
                                    {
                                        backgroundColor: item ? item.color : 'rgba(255,255,255,0.05)',
                                        height: ITEM_SIZE * 0.8, // Slightly shorter than wide
                                    }
                                ]}
                            >
                                {item ? (
                                    <>
                                        <LayoutGrid size={20} color="rgba(255,255,255,0.8)" style={{ marginBottom: 4 }} />
                                        <Text style={styles.itemName}>{item.name}</Text>
                                        {optimizing && (
                                            <MotiView
                                                from={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                transition={{ loop: true, type: 'timing', duration: 500 }}
                                                style={StyleSheet.absoluteFillObject}
                                            >
                                                <View style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.3)' }} />
                                            </MotiView>
                                        )}
                                    </>
                                ) : (
                                    <Layers size={20} color="rgba(255,255,255,0.1)" />
                                )}
                            </MotiView>
                        ))}
                    </AnimatePresence>
                </View>
            </View>
        </View>
    );
}

// Custom layout transition helps Moti understand position changes
// Just passing 'Layout' to MotiView layout prop typically works for reordering if configured correctly
// But for simplicty in this snippet we usually rely on key changes or just Moti's auto layout.
// Note: In strict 'layout' prop usage, we might need to import Layout from react-native-reanimated.
import { Layout } from 'react-native-reanimated';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 12,
        color: '#94A3B8',
    },
    optimizeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#8B5CF6',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 8,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    },
    glassPanel: {
        backgroundColor: 'rgba(21, 27, 43, 0.7)',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    legend: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 16,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 2,
    },
    legendText: {
        color: '#94A3B8',
        fontSize: 12,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        justifyContent: 'center', // Center the grid items
    },
    gridItem: {
        width: ITEM_SIZE,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    itemName: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 10,
        marginTop: 2,
    },
});
