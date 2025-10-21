import React, { useRef, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
  TouchableOpacity,
  Share,
  Animated,
  Easing,
  ImageBackground,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

const BG_OVERLAY = 'rgba(34, 38, 58, 0.4)';
const CARD = '#9d4ba3ff';
const INFO_CARD_BG = '#9d4ba3ff'; 
const TEXT = '#FFFFFF';
const SUBTEXT = 'rgba(255,255,255,0.85)';
const BTN_GREEN = '#d1a1e8ff';
const BTN_TEXT = '#0B0F1A';

const ASSETS = {
  background: require('../assets/background.png'),
  logo: require('../assets/onb_duck_logo.png'),
};

export default function InfoScreen() {
  const headOpacity = useRef(new Animated.Value(0)).current;
  const headY = useRef(new Animated.Value(-12)).current;

  const infoCardOpacity = useRef(new Animated.Value(0)).current;
  const infoCardY = useRef(new Animated.Value(12)).current;
  const infoCardScale = useRef(new Animated.Value(0.95)).current;


  const run = useCallback(() => {
    headOpacity.setValue(0); headY.setValue(-12);
    infoCardOpacity.setValue(0); infoCardY.setValue(12); infoCardScale.setValue(0.95);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(headOpacity, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(headY, { toValue: 0, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(infoCardOpacity, { toValue: 1, duration: 400, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(infoCardY, { toValue: 0, duration: 400, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(infoCardScale, { toValue: 1, duration: 400, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ])
    ]).start();
  }, [headOpacity, headY, infoCardOpacity, infoCardY, infoCardScale]);

  useFocusEffect(useCallback(() => { run(); }, [run]));

  const onShare = async () => {
    try { await Share.share({ message: ' Kawaii Dragon Mood — get daily smiles, jokes and funny nicknames! ' }); } catch {}
  };

  return (
    <ImageBackground source={ASSETS.background} style={styles.background} resizeMode="cover">
      <View style={styles.overlay} />
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaShim}>
        <Animated.View style={[styles.header, { opacity: headOpacity, transform: [{ translateY: headY }] }]}>
          <Text style={styles.headerTitle}>Information</Text>
        </Animated.View>
        <View style={styles.centerWrap}>
          
          <Animated.View 
            style={[
              styles.infoCard, 
              { 
                opacity: infoCardOpacity, 
                transform: [
                  { translateY: infoCardY }, 
                  { scale: infoCardScale }
                ] 
              }
            ]}
          >
            <Image source={ASSETS.logo} style={styles.logo} resizeMode="contain" />
            <Text style={styles.desc}>
               Kawaii Dragon Mood is your personal good mood club.{'\n\n'}
              Get a smiley face every day, read jokes, come up with funny
              nicknames and laugh with your guide Dragon .{'\n\n'}
              Here, every day starts with a roar of joy!!
            </Text>
            <TouchableOpacity style={styles.shareBtn} onPress={onShare} activeOpacity={0.9}>
              <Text style={styles.shareText}>Share</Text>
            </TouchableOpacity>
          </Animated.View>

        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { 
    flex: 1, 
    width: '100%', 
    height: '100%', 
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: BG_OVERLAY,
  },
  safeAreaShim: { 
    flex: 1, 
  },
  header: {
    backgroundColor: CARD,
    paddingHorizontal: 16,
    paddingVertical: 44,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  headerTitle: { color: TEXT, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  centerWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 18 },
  
 
  infoCard: { 
    width: '100%', 
    maxWidth: 360, 
    backgroundColor: INFO_CARD_BG, 
    borderRadius: 20, 
    padding: 24, 
    alignItems: 'center',
  },
  
  logo: { alignSelf: 'center', width: 140, height: 140, marginBottom: 18, marginTop: 12 },
  desc: { color: SUBTEXT, fontSize: 16, lineHeight: 22, textAlign: 'center', marginBottom: 24 },
  shareBtn: { 
    backgroundColor: BTN_GREEN, 
    height: 46, 
    borderRadius: 12, 
    alignSelf: 'stretch',
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  shareText: { color: BTN_TEXT, fontWeight: '800', letterSpacing: 0.2 },
});