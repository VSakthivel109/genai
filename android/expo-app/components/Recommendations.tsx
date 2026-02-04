import React, { useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Pressable, Dimensions } from 'react-native';
import { MotiView } from 'moti';
import { TrendingUp, ShoppingCart, Zap, Star } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

const PRODUCTS = [
    { id: '1', name: "Neon Runner 2049", category: "Footwear", price: "$129.99", score: 98, trend: "High", colors: ['#FF0080', '#7928CA'] },
    { id: '2', name: "Cyber Jacket Pro", category: "Apparel", price: "$249.50", score: 95, trend: "Rising", colors: ['#4299E1', '#3182CE'] },
    { id: '3', name: "Holo-Visor X1", category: "Accessories", price: "$89.00", score: 92, trend: "Stable", colors: ['#00B5D8', '#319795'] },
    { id: '4', name: "Quantum Kicks", category: "Footwear", price: "$159.99", score: 89, trend: "High", colors: ['#ECC94B', '#D69E2E'] },
    { id: '5', name: "Neural Link Band", category: "Tech", price: "$299.99", score: 88, trend: "New", colors: ['#F56565', '#C53030'] },
    { id: '6', name: "Stealth Bag", category: "Accessories", price: "$79.50", score: 85, trend: "Stable", colors: ['#805AD5', '#6B46C1'] },
];

const { width } = Dimensions.get('window');
const COLUMN_COUNT = width > 600 ? 3 : 2; // Simple response to screen width

export default function Recommendations() {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>AI Product Intelligence</Text>
                    <Text style={styles.subtitle}>Top performing items based on real-time market data</Text>
                </View>
                <View style={[styles.glassPanel, styles.confidenceBadge]}>
                    <Zap size={16} color="#06B6D4" />
                    <Text style={styles.confidenceText}>98.4%</Text>
                </View>
            </View>

            <FlatList
                data={PRODUCTS}
                keyExtractor={(item) => item.id}
                numColumns={1} // Keep it simple list for mobile, or 2 columns
                contentContainerStyle={styles.list}
                renderItem={({ item, index }) => (
                    <MotiView
                        from={{ opacity: 0, translateY: 20 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{ delay: index * 100, type: 'timing', duration: 500 }}
                        style={styles.card}
                    >
                        <LinearGradient
                            colors={item.colors}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.imagePlaceholder}
                        >
                            <View style={styles.trendBadge}>
                                <TrendingUp size={12} color={item.trend === "High" ? "#48BB78" : "white"} />
                                <Text style={styles.trendText}>{item.trend}</Text>
                            </View>
                        </LinearGradient>

                        <View style={styles.cardContent}>
                            <View style={styles.cardHeader}>
                                <View>
                                    <Text style={styles.productName}>{item.name}</Text>
                                    <Text style={styles.productCategory}>{item.category}</Text>
                                </View>
                                <Text style={styles.productPrice}>{item.price}</Text>
                            </View>

                            <View style={styles.cardFooter}>
                                <View style={styles.scoreContainer}>
                                    <View style={styles.scoreCircle}>
                                        <Text style={styles.scoreText}>{item.score}</Text>
                                    </View>
                                    <Text style={styles.scoreLabel}>AI Score</Text>
                                </View>
                                <Pressable style={styles.cartButton}>
                                    <ShoppingCart size={18} color="#8B5CF6" />
                                </Pressable>
                            </View>
                        </View>
                    </MotiView>
                )}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'transparent',
        padding: 16,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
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
        maxWidth: '70%',
    },
    glassPanel: {
        backgroundColor: 'rgba(21, 27, 43, 0.7)',
        borderRadius: 16,
        padding: 8,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.05)',
    },
    confidenceBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
    },
    confidenceText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 12,
    },
    list: {
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#151B2B',
        borderRadius: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        overflow: 'hidden',
    },
    imagePlaceholder: {
        height: 140,
        width: '100%',
        justifyContent: 'flex-start',
        alignItems: 'flex-end',
        padding: 10,
    },
    trendBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingVertical: 4,
        paddingHorizontal: 8,
        borderRadius: 4,
    },
    trendText: {
        color: 'white',
        fontSize: 10,
        fontWeight: 'bold',
    },
    cardContent: {
        padding: 16,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    productName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 4,
    },
    productCategory: {
        fontSize: 12,
        color: '#94A3B8',
    },
    productPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#8B5CF6',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.03)',
        padding: 12,
        borderRadius: 8,
    },
    scoreContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    scoreCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: 'rgba(139, 92, 246, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scoreText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 12,
    },
    scoreLabel: {
        color: 'white',
        fontSize: 12,
        fontWeight: '500',
    },
    cartButton: {
        padding: 8,
        borderWidth: 1,
        borderColor: '#8B5CF6',
        borderRadius: 8,
    },
});
