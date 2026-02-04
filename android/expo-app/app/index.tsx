import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, Pressable, StatusBar, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Home, Grid, Settings, LogOut, Package, BarChart2 } from 'lucide-react-native';
import Login from '../components/Login';
import Recommendations from '../components/Recommendations';
import Arrangement from '../components/Arrangement';

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeTab, setActiveTab] = useState<'recommendations' | 'arrangement'>('recommendations');

    if (!isLoggedIn) {
        return (
            <>
                <StatusBar barStyle="light-content" />
                <Login onLogin={() => setIsLoggedIn(true)} />
            </>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={['#0B0F19', '#151B2B']}
                style={styles.background}
            />

            <SafeAreaView style={styles.safeArea}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.headerTitle}>Welcome Back</Text>
                        <View style={styles.statusContainer}>
                            <View style={styles.statusDot} />
                            <Text style={styles.statusText}>System Operational</Text>
                        </View>
                    </View>

                    <Pressable onPress={() => setIsLoggedIn(false)} style={styles.logoutBtn}>
                        <LogOut size={20} color="#ef4444" />
                    </Pressable>
                </View>

                {/* Content */}
                <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
                    {activeTab === 'recommendations' ? <Recommendations /> : <Arrangement />}
                </ScrollView>

                {/* Bottom Navigation */}
                <View style={styles.bottomNav}>
                    <Pressable
                        style={[styles.navItem, activeTab === 'recommendations' && styles.navItemActive]}
                        onPress={() => setActiveTab('recommendations')}
                    >
                        <Home size={24} color={activeTab === 'recommendations' ? '#8B5CF6' : '#94A3B8'} />
                        <Text style={[styles.navText, activeTab === 'recommendations' && styles.navTextActive]}>Home</Text>
                    </Pressable>

                    <Pressable
                        style={[styles.navItem, activeTab === 'arrangement' && styles.navItemActive]}
                        onPress={() => setActiveTab('arrangement')}
                    >
                        <Grid size={24} color={activeTab === 'arrangement' ? '#8B5CF6' : '#94A3B8'} />
                        <Text style={[styles.navText, activeTab === 'arrangement' && styles.navTextActive]}>Shelf</Text>
                    </Pressable>

                    <Pressable style={styles.navItem}>
                        <Package size={24} color="#94A3B8" style={{ opacity: 0.5 }} />
                        <Text style={styles.navText}>Stoc</Text>
                    </Pressable>

                    <Pressable style={styles.navItem}>
                        <BarChart2 size={24} color="#94A3B8" style={{ opacity: 0.5 }} />
                        <Text style={styles.navText}>Stats</Text>
                    </Pressable>
                </View>

            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0B0F19',
    },
    background: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
        gap: 6,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#4ade80',
    },
    statusText: {
        color: '#94A3B8',
        fontSize: 12,
    },
    logoutBtn: {
        padding: 8,
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        borderRadius: 8,
    },
    content: {
        flex: 1,
    },
    contentContainer: {
        paddingBottom: 100, // Space for bottom nav
    },
    bottomNav: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        backgroundColor: 'rgba(21, 27, 43, 0.9)',
        borderRadius: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.30,
        shadowRadius: 4.65,
        elevation: 8,
    },
    navItem: {
        alignItems: 'center',
        gap: 4,
    },
    navItemActive: {
        // scale: 1.1? No, transform in styles is better
    },
    navText: {
        color: '#94A3B8',
        fontSize: 10,
    },
    navTextActive: {
        color: '#8B5CF6',
        fontWeight: 'bold',
    },
});
