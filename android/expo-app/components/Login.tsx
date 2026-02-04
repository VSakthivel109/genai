import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { MotiView } from 'moti';
import { Sparkles, ScanFace, Lock, ArrowRight } from 'lucide-react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming, withSequence } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

interface LoginProps {
    onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
    const [loading, setLoading] = useState(false);
    const [username, setUsername] = useState('admin');
    const [password, setPassword] = useState('password');

    const handleSubmit = () => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            onLogin();
        }, 1500);
    };

    return (
        <View style={styles.container}>
            {/* Background Blobs - Simplified for Mobile Performance */}
            <MotiView
                from={{ scale: 1, rotate: '0deg' }}
                animate={{ scale: 1.2, rotate: '90deg' }}
                transition={{ type: 'timing', duration: 10000, loop: true }}
                style={[styles.blob, styles.blob1]}
            />
            <MotiView
                from={{ scale: 1, rotate: '0deg' }}
                animate={{ scale: 1.1, rotate: '-60deg' }}
                transition={{ type: 'timing', duration: 8000, loop: true }}
                style={[styles.blob, styles.blob2]}
            />

            <MotiView
                from={{ opacity: 0, translateY: 20 }}
                animate={{ opacity: 1, translateY: 0 }}
                transition={{ type: 'timing', duration: 800 }}
                style={styles.card}
            >
                <View style={styles.header}>
                    <View style={styles.iconContainer}>
                        <Sparkles size={32} color="#8B5CF6" />
                    </View>
                    <Text style={styles.title}>SmartRetail AI</Text>
                    <Text style={styles.subtitle}>Next-Gen Store Management</Text>
                </View>

                <View style={styles.form}>
                    <View style={styles.inputContainer}>
                        <ScanFace size={20} color="#94A3B8" style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Store ID / Admin User"
                            placeholderTextColor="#64748B"
                            value={username}
                            onChangeText={setUsername}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Lock size={20} color="#94A3B8" style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Password"
                            placeholderTextColor="#64748B"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                        />
                    </View>

                    <Pressable
                        onPress={handleSubmit}
                        disabled={loading}
                        style={({ pressed }) => [
                            styles.button,
                            pressed && styles.buttonPressed
                        ]}
                    >
                        {loading ? (
                            <Text style={styles.buttonText}>Authenticating...</Text>
                        ) : (
                            <View style={styles.buttonContent}>
                                <Text style={styles.buttonText}>Access Dashboard</Text>
                                <ArrowRight size={18} color="white" />
                            </View>
                        )}
                    </Pressable>
                </View>

                <Text style={styles.footerText}>
                    Protected by Quantum Encryption
                </Text>
            </MotiView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0B0F19',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    blob: {
        position: 'absolute',
        width: width * 1.2,
        height: width * 1.2,
        borderRadius: width * 0.6,
        opacity: 0.2,
    },
    blob1: {
        backgroundColor: '#8B5CF6',
        top: -width * 0.4,
        left: -width * 0.4,
    },
    blob2: {
        backgroundColor: '#EC4899',
        bottom: -width * 0.4,
        right: -width * 0.4,
    },
    card: {
        width: '90%',
        maxWidth: 400,
        backgroundColor: 'rgba(21, 27, 43, 0.8)',
        borderRadius: 20,
        padding: 30,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        alignItems: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: 30,
    },
    iconContainer: {
        padding: 12,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        marginBottom: 16,
    },
    title: {
        fontSize: 28,
        fontWeight: '800',
        color: 'white',
        marginBottom: 8,
        textAlign: 'center',
    },
    subtitle: {
        color: '#94A3B8',
        fontSize: 14,
    },
    form: {
        width: '100%',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
        marginBottom: 16,
        paddingHorizontal: 12,
        height: 50,
    },
    inputIcon: {
        marginRight: 10,
    },
    input: {
        flex: 1,
        color: 'white',
        fontSize: 16,
    },
    button: {
        backgroundColor: '#8B5CF6',
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#8B5CF6',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 10,
    },
    buttonPressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    footerText: {
        marginTop: 24,
        color: '#94A3B8',
        fontSize: 12,
    },
});
