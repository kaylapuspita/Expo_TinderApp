import React from 'react';
import { Dimensions, StyleSheet, Text, View, Image } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
    interpolate,
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    Extrapolate,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.3;

interface CardProps {
    item: { id: number; title: string; image: string };
    onSwipeLeft: () => void;
    onSwipeRight: () => void;
    isFirst: boolean;
    index: number;
}

const SwipeableCard = ({ item, onSwipeLeft, onSwipeRight, isFirst, index }: CardProps) => {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);

    const panGesture = Gesture.Pan()
        .enabled(isFirst)
        .onUpdate((event) => {
            translateX.value = event.translationX;
            translateY.value = event.translationY;
        })
        .onEnd((event) => {
            if (event.translationX > SWIPE_THRESHOLD) {
                translateX.value = withSpring(width * 1.5);
                runOnJS(onSwipeRight)();
            } else if (event.translationX < -SWIPE_THRESHOLD) {
                translateX.value = withSpring(-width * 1.5);
                runOnJS(onSwipeLeft)();
            } else {
                translateX.value = withSpring(0);
                translateY.value = withSpring(0);
            }
        });

    const animatedStyle = useAnimatedStyle(() => {
        const rotate = interpolate(translateX.value, [-width, 0, width], [-15, 0, 15]);
        const scale = isFirst ? 1 : interpolate(index, [0, 3], [1, 0.94]);
        const stackOffset = isFirst ? 0 : index * 10;

        return {
            transform: [
                { translateX: translateX.value },
                { translateY: translateY.value + stackOffset },
                { rotate: isFirst ? `${rotate}deg` : '0deg' },
                { scale: scale }
            ],
            zIndex: -index,
        };
    });

    
    const footerStyle = useAnimatedStyle(() => {
       
        const isSwiping = Math.abs(translateX.value) > 2; 
        
        return {
            opacity: (isFirst && isSwiping) ? 1 : 0,
        };
    });

    
    const heartStyle = useAnimatedStyle(() => ({
        opacity: interpolate(translateX.value, [10, 60], [0, 1], Extrapolate.CLAMP),
    }));

    const xStyle = useAnimatedStyle(() => ({
        opacity: interpolate(translateX.value, [-60, -10], [1, 0], Extrapolate.CLAMP),
    }));

    return (
        <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.card, animatedStyle]}>
                <Image source={{ uri: item.image }} style={styles.image} />
                
               
                <Animated.View style={[styles.iconWrapper, styles.leftIcon, heartStyle]}>
                    <Ionicons name="heart" size={60} color="#FF3B30" />
                </Animated.View>

               
                <Animated.View style={[styles.iconWrapper, styles.rightIcon, xStyle]}>
                    <Ionicons name="close" size={60} color="#FF3B30" />
                </Animated.View>

                
                <Animated.View style={[styles.footer, footerStyle]}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                </Animated.View>
            </Animated.View>
        </GestureDetector>
    );
};

export default SwipeableCard;

const styles = StyleSheet.create({
    card: {
        width: width * 0.85,
        height: 500,
        backgroundColor: '#000',
        borderRadius: 25,
        position: 'absolute',
        overflow: 'hidden',
        elevation: 10,
    },
    image: {
        width: '100%',
        height: '100%',
        position: 'absolute',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 25,
        paddingBottom: 35,
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    cardTitle: {
        color: '#FFFFFF',
        fontSize: 32,
        fontWeight: 'bold',
    },
    iconWrapper: {
        position: 'absolute',
        top: 30,
        zIndex: 50,
    },
    leftIcon: { left: 30 },
    rightIcon: { right: 30 },
});