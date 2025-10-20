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
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

const BG = '#22263A';
const CARD = '#3A3D51';
const TEXT = '#FFFFFF';
const SUBTEXT = 'rgba(255,255,255,0.85)';
const BTN_GREEN = '#3DC55B';
const BTN_TEXT = '#0B0F1A';

const ASSETS = {
  logo: require('../assets/onb_duck_logo.png'),
};

export default function InfoScreen() {
  const headOpacity = useRef(new Animated.Value(0)).current;
  const headY = useRef(new Animated.Value(-12)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const logoY = useRef(new Animated.Value(12)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const textY = useRef(new Animated.Value(12)).current;
  const btnOpacity = useRef(new Animated.Value(0)).current;
  const btnY = useRef(new Animated.Value(12)).current;

  const run = useCallback(() => {
    headOpacity.setValue(0); headY.setValue(-12);
    logoOpacity.setValue(0); logoY.setValue(12);
    textOpacity.setValue(0); textY.setValue(12);
    btnOpacity.setValue(0); btnY.setValue(12);
    Animated.sequence([
      Animated.parallel([
        Animated.timing(headOpacity, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(headY, { toValue: 0, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.stagger(100, [
        Animated.parallel([
          Animated.timing(logoOpacity, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
          Animated.timing(logoY, { toValue: 0, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(textOpacity, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(textY, { toValue: 0, duration: 300, useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(btnOpacity, { toValue: 1, duration: 280, useNativeDriver: true }),
          Animated.timing(btnY, { toValue: 0, duration: 280, useNativeDriver: true }),
        ]),
      ]),
    ]).start();
  }, [headOpacity, headY, logoOpacity, logoY, textOpacity, textY, btnOpacity, btnY]);

  useFocusEffect(useCallback(() => { run(); }, [run]));

  const onShare = async () => {
    try { await Share.share({ message: 'Duck Quack Club — get daily smiles, jokes and funny nicknames! 🦆' }); } catch {}
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />
      <Animated.View style={[styles.header, { opacity: headOpacity, transform: [{ translateY: headY }] }]}>
        <Text style={styles.headerTitle}>Information</Text>
      </Animated.View>
      <View style={styles.centerWrap}>
        <View style={styles.contentBox}>
          <Animated.View style={{ opacity: logoOpacity, transform: [{ translateY: logoY }] }}>
            <Image source={ASSETS.logo} style={styles.logo} resizeMode="contain" />
          </Animated.View>
          <Animated.Text style={[styles.desc, { opacity: textOpacity, transform: [{ translateY: textY }] }]}>
            Duck Quack Club is your personal good mood club.{'\n\n'}
            Get a smiley face every day, read jokes, come up with funny
            nicknames and laugh with your guide Duck the duck.{'\n\n'}
            Here, every day starts with a “quack”!
          </Animated.Text>
          <Animated.View style={{ opacity: btnOpacity, transform: [{ translateY: btnY }] }}>
            <TouchableOpacity style={styles.shareBtn} onPress={onShare} activeOpacity={0.9}>
              <Text style={styles.shareText}>Share</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  header: {
    backgroundColor: CARD,
    paddingHorizontal: 16,
    paddingVertical: 44,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  headerTitle: { color: TEXT, fontSize: 20, fontWeight: '800', textAlign: 'center' },
  centerWrap: { flex: 1, alignItems: 'center', justifyContent: 'flex-start', paddingHorizontal: 18 },
  contentBox: { width: '100%', maxWidth: 360, alignSelf: 'center', paddingTop: 24 },
  logo: { alignSelf: 'center', width: 180, height: 180, marginBottom: 12 },
  desc: { color: SUBTEXT, fontSize: 18, lineHeight: 24, textAlign: 'left', marginBottom: 18 },
  shareBtn: { backgroundColor: BTN_GREEN, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  shareText: { color: BTN_TEXT, fontWeight: '800', letterSpacing: 0.2 },
});
