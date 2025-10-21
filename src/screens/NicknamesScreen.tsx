import React, { useMemo, useState, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  TextInput,
  TouchableOpacity,
  Image,
  Share,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Easing,
  ImageBackground, 
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

const BG_OVERLAY = 'rgba(34, 38, 58, 0.4)'; 
const CARD = '#8062b1ff';
const TEXT = '#FFFFFF';
const SUBTEXT = 'rgba(255,255,255,0.85)';
const BTN_GREEN = '#d1a1e8ff';
const BTN_TEXT = '#0B0F1A';

const ASSETS = {
  background: require('../assets/background.png'), 
  duck: require('../assets/onb_duck_logo.png'),
};

const RAW_NICKS = [
  'Big Quack Energy','Sir Beakington','Lady Waddle','Captain Splash','Dr. Quacktopus','Lemon Beak','The Chill Bill','Lord of Feathers','Wing Commander','QuackDaddy','Smooth Ducker','Miss Pond Queen','Duckie Fresh','BubbleBeak','Golden Wing','Major Quack','Lil\' Waddle','Funky Feathers','Splashlord','The Beakster','Lady Splashington','Mr. Kriaklot','Feather Fury','Aqua Quack','ChillDuck Supreme','Commander Waddle','Quackzilla','Tiny Feather','SoftBeak','Big Pond Boss','DuckStar','HoneyBeak','Beaknificent','Lord Splash','Quack Queen','The LoudBeak','Captain Featherface','Dr. Splashington','Lil\' Quacker','Supreme Beak','Pond Wizard','GoldSplash','Sir WiggleWing','Miss QuackyMood','Super Waddle','Bubble Commander','Duckadelic','QuackRock','Beakie Smalls','Sir Chillington','Major FluffyBeak','Wingmaster','Duck\'n\'Roll','Pond Rider','Queen Quackalina','WaddleWitch','The Beakinator','Dr. Featherlove','Count Kriakula','Lady LemonSplash','Neon Beak','Sir Duckalot','Chillwave Quack','The Cozy Wing','Goldie Beak','Turbo Quacker','Pink Pondy','Captain Smooth','Lord SnuggleBeak','DuckVibe','Quack Supreme','FeatherShock','Sweet Waddles','Bubble Commander','Master Pond','Queen Bubbles','Duckstorm','LazyBeak','FunkBeak','Sir Floatington','The Fluffy Lord','BeakBoss','Ducklight','Quackadelic','SplashMate','Chill Bill Junior','Sunny Beak','MoonQuack','The Wet Legend','Aqua Wizard','Soft Quacker','Lord Duckworth','Neon Feathers','Duckie Deluxe','Pond Phantom','Lady Dreambeak','Beak Mode','Gold Quacker','Duckzilla Prime','Sir Kriak Supreme'
];

function pickRandom(arr: string[], exclude?: string) {
  if (!arr.length) return '';
  let next = arr[Math.floor(Math.random() * arr.length)];
  if (exclude && arr.length > 1) {
    while (next === exclude) next = arr[Math.floor(Math.random() * arr.length)];
  }
  return next;
}

export default function NicknamesScreen() {
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const canContinue = useMemo(() => name.trim().length >= 2, [name]);

  const duckO = useRef(new Animated.Value(0)).current;
  const duckY = useRef(new Animated.Value(12)).current;
  const subO = useRef(new Animated.Value(0)).current;
  const subY = useRef(new Animated.Value(12)).current;
  const inputO = useRef(new Animated.Value(0)).current;
  const inputY = useRef(new Animated.Value(12)).current;
  const btnO = useRef(new Animated.Value(0)).current;
  const btnY = useRef(new Animated.Value(12)).current;

  const nameO = useRef(new Animated.Value(0)).current;
  const nameY = useRef(new Animated.Value(12)).current;
  const nickO = useRef(new Animated.Value(0)).current;
  const nickY = useRef(new Animated.Value(12)).current;
  const actionsO = useRef(new Animated.Value(0)).current;
  const actionsY = useRef(new Animated.Value(12)).current;

  const runFormAnim = useCallback(() => {
    duckO.setValue(0); duckY.setValue(12);
    subO.setValue(0); subY.setValue(12);
    inputO.setValue(0); inputY.setValue(12);
    btnO.setValue(0); btnY.setValue(12);
    Animated.stagger(90, [
      Animated.parallel([
        Animated.timing(duckO, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(duckY, { toValue: 0, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(subO, { toValue: 1, duration: 260, useNativeDriver: true }),
        Animated.timing(subY, { toValue: 0, duration: 260, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(inputO, { toValue: 1, duration: 260, useNativeDriver: true }),
        Animated.timing(inputY, { toValue: 0, duration: 260, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(btnO, { toValue: 1, duration: 240, useNativeDriver: true }),
        Animated.timing(btnY, { toValue: 0, duration: 240, useNativeDriver: true }),
      ]),
    ]).start();
  }, [duckO, duckY, subO, subY, inputO, inputY, btnO, btnY]);

  const runResultAnim = useCallback(() => {
    nameO.setValue(0); nameY.setValue(12);
    nickO.setValue(0); nickY.setValue(12);
    actionsO.setValue(0); actionsY.setValue(12);
    Animated.stagger(100, [
      Animated.parallel([
        Animated.timing(nameO, { toValue: 1, duration: 260, useNativeDriver: true }),
        Animated.timing(nameY, { toValue: 0, duration: 260, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(nickO, { toValue: 1, duration: 300, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(nickY, { toValue: 0, duration: 300, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(actionsO, { toValue: 1, duration: 260, useNativeDriver: true }),
        Animated.timing(actionsY, { toValue: 0, duration: 260, useNativeDriver: true }),
      ]),
    ]).start();
  }, [nameO, nameY, nickO, nickY, actionsO, actionsY]);

  useFocusEffect(
    useCallback(() => {
      setNickname(null);
      setName('');
      setLoading(false);
      runFormAnim();
      return () => {};
    }, [runFormAnim])
  );

  const onContinue = async () => {
    if (!canContinue || loading) return;
    setLoading(true);
    setTimeout(() => {
      setNickname(pickRandom(RAW_NICKS));
      setLoading(false);
      setTimeout(runResultAnim, 16);
    }, 500);
  };

  const onTryAgain = () => {
    if (loading) return;
    setNickname(null);
    setName('');
    setTimeout(runFormAnim, 16);
  };

  const onShare = async () => {
    if (!nickname) return;
    const msg = `${name.trim()} — ${nickname}`;
    try { await Share.share({ message: msg }); } catch {}
  };

  return (
    <ImageBackground source={ASSETS.background} style={styles.background} resizeMode="cover">
      <View style={styles.overlay} />
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaShim}>
        <KeyboardAvoidingView style={styles.container} behavior={Platform.select({ ios: 'padding', android: undefined })}>
          {!nickname ? (
            <View style={styles.content}>
              <Animated.View style={{ opacity: duckO, transform: [{ translateY: duckY }] }}>
                <Image source={ASSETS.duck} style={styles.duck} resizeMode="contain" />
              </Animated.View>
              <Animated.Text style={[styles.subtitle, { opacity: subO, transform: [{ translateY: subY }] }]}>
                Enter your friend's name and{'\n'}I'll find him a dragon soul.
              </Animated.Text>

              <Animated.View style={{ width: '100%', opacity: inputO, transform: [{ translateY: inputY }] }}>
                <TextInput
                  style={styles.input}
                  placeholder="Enter name"
                  placeholderTextColor="rgba(255,255,255,0.45)"
                  value={name}
                  onChangeText={setName}
                  autoCapitalize="words"
                  editable={!loading}
                  returnKeyType="done"
                  onSubmitEditing={onContinue}
                />
              </Animated.View>

              <Animated.View style={{ width: '100%', opacity: btnO, transform: [{ translateY: btnY }] }}>
                <TouchableOpacity
                  style={[styles.button, !canContinue && styles.buttonDisabled]}
                  onPress={onContinue}
                  activeOpacity={0.9}
                  disabled={!canContinue || loading}
                >
                  {loading ? <ActivityIndicator color={BTN_TEXT} /> : <Text style={styles.buttonText}>CONTINUE</Text>}
                </TouchableOpacity>
              </Animated.View>
            </View>
          ) : (
            <View style={styles.content}>
              <Animated.View style={{ alignSelf: 'stretch', opacity: nameO, transform: [{ translateY: nameY }] }}>
                <View style={styles.nameField}>
                  <Text style={styles.nameFieldText} numberOfLines={1}>{name.trim()}</Text>
                </View>
                <Text style={styles.resultArrow}>↓</Text>
              </Animated.View>

              <Animated.Text style={[styles.resultTitle, { opacity: nickO, transform: [{ translateY: nickY }] }]} numberOfLines={2}>
                {nickname}
              </Animated.Text>

              <Image source={ASSETS.duck} style={[styles.duck, { marginTop: 12 }]} resizeMode="contain" />

              <Animated.View style={[styles.row, { opacity: actionsO, transform: [{ translateY: actionsY }] }]}>
                <TouchableOpacity style={styles.tryBtn} onPress={onTryAgain} activeOpacity={0.9}>
                  <Text style={styles.tryBtnText}>Try again</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.shareBtn} onPress={onShare} activeOpacity={0.9}>
                  <Text style={styles.shareBtnText}>Share</Text>
                </TouchableOpacity>
              </Animated.View>
            </View>
          )}
        </KeyboardAvoidingView>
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
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingHorizontal: 20 
  },
  content: { width: '100%', alignItems: 'center' },
  duck: { 
    width: 180, 
    height: 180, 
    marginBottom: 16,
    borderRadius: 33,
  },
  subtitle: { color: SUBTEXT, textAlign: 'center', lineHeight: 20, marginBottom: 18 },
  input: {
    width: '100%',
    height: 46,
    backgroundColor: CARD,
    borderRadius: 10,
    paddingHorizontal: 14,
    color: TEXT,
    marginBottom: 12,
  },
  button: {
    width: '100%',
    height: 54,
    backgroundColor: BTN_GREEN,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: BTN_TEXT, fontWeight: '800', letterSpacing: 0.5 },
  nameField: {
    height: 40,
    borderRadius: 10,
    backgroundColor: CARD,
    justifyContent: 'center',
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  nameFieldText: { color: TEXT, fontSize: 14 },
  resultArrow: { color: TEXT, fontSize: 18, marginBottom: 6, textAlign: 'center' },
  resultTitle: { color: TEXT, fontSize: 28, fontWeight: '800', textAlign: 'center', marginHorizontal: 12 },
  row: { flexDirection: 'row', columnGap: 10, marginTop: 18 },
  tryBtn: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    height: 44,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tryBtnText: { color: TEXT, fontWeight: '800' },
  shareBtn: {
    backgroundColor: BTN_GREEN,
    borderRadius: 12,
    height: 44,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareBtnText: { color: BTN_TEXT, fontWeight: '800' },
});