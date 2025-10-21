import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Image,
  StatusBar, 
  Dimensions, 
  Animated, 
  Easing,
  ImageBackground, 
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const BG_OVERLAY = 'rgba(34, 38, 58, 0.4)'; 
const CARD = '#9d4ba3ff';
const TEXT = '#FFFFFF';
const SUBTEXT = 'rgba(255,255,255,0.85)';
const BTN_GREEN = '#d1a1e8ff';
const BTN_TEXT = '#0B0F1A';
const PROGRESS_BG = 'rgba(255,255,255,0.18)';
const PROGRESS_FG = '#FFFFFF';

const ASSETS = {
  background: require('../assets/background.png'), 
  screen1: require('../assets/onb_duck_logo.png'),
  screen2: require('../assets/onb_emoji.png'),
  screen3: require('../assets/onb_oranges.png'),
  screen4: require('../assets/onb_megaphone.png'),
};

export default function OnboardingScreen({ navigation }: Props) {
  const [index, setIndex] = useState(0);

  const pages = useMemo(
    () => [
      {
        key: 's1',
        image: ASSETS.screen1,
        title: 'Welcome!',
        text:
          "I’m Dragon,\nyour fun guide to the Kawaii Dragon Mood.\n" +
          "Every day brings good mood, new jokes and bonus emoticons.\n" +
          "Ready to laugh until you cry?",
        cta: 'NEXT',
      },
      {
        key: 's2',
        image: ASSETS.screen2,
        title: 'Daily emoticons',
        text:
          "Come in every day and get your\nmood emoticon!\nMissed the day? The dragon will be offended.",
        cta: 'CONTINUE',
      },
      {
        key: 's3',
        image: ASSETS.screen3,
        title: '3 worlds of jokes',
        text:
          "Party, School, Friends — choose where\nyou want to laugh!\nEach category has 50 unique jokes.\nIt won’t be boring — tested by dragons.",
        cta: 'OKAY',
      },
      {
        key: 's4',
        image: ASSETS.screen4,
        title: 'Nicknames for friends',
        text:
          "Enter a name — and you’ll get a legendary\ndragon nickname!\nNow your friend is not just George, but\nBig Quack Energy!",
        cta: 'START',
      },
    ],
    []
  );

  const step = pages[index];
  const { width: W } = Dimensions.get('window');
  const CARD_W = Math.min(360, W - 24);
  const CARD_H = 380;
  const PROGRESS_W = 120;

  const heroOpacity = useRef(new Animated.Value(0)).current;
  const heroY = useRef(new Animated.Value(12)).current;
  const cardOpacity = useRef(new Animated.Value(0)).current;
  const cardY = useRef(new Animated.Value(24)).current;
  const titleOpacity = useRef(new Animated.Value(0)).current;
  const bodyOpacity = useRef(new Animated.Value(0)).current;
  const btnOpacity = useRef(new Animated.Value(0)).current;
  const progress = useRef(new Animated.Value(0)).current;

  const runIn = () => {
    heroOpacity.setValue(0); heroY.setValue(12);
    cardOpacity.setValue(0); cardY.setValue(24);
    titleOpacity.setValue(0); bodyOpacity.setValue(0); btnOpacity.setValue(0);

    Animated.sequence([
      Animated.parallel([
        Animated.timing(heroOpacity, { toValue: 1, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(heroY, { toValue: 0, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(cardOpacity, { toValue: 1, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(cardY, { toValue: 0, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.stagger(90, [
        Animated.timing(titleOpacity, { toValue: 1, duration: 240, useNativeDriver: true }),
        Animated.timing(bodyOpacity,  { toValue: 1, duration: 260, useNativeDriver: true }),
        Animated.timing(btnOpacity,   { toValue: 1, duration: 260, useNativeDriver: true }),
      ]),
    ]).start();
  };

  useEffect(() => {
    runIn();
    Animated.timing(progress, {
      toValue: (index + 1) / pages.length,
      duration: 320,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [index]);

  const onNext = () => {
    if (index < pages.length - 1) setIndex(i => i + 1);
    else navigation.replace('ChooseSmile');
  };

  return (

    <ImageBackground source={ASSETS.background} style={styles.background} resizeMode="cover">
     
      <View style={styles.overlay} />
      
      <StatusBar barStyle="light-content" />
      
      <View style={styles.container}>
        <Animated.View style={[styles.heroWrap, { opacity: heroOpacity, transform: [{ translateY: heroY }] }]}>
          <Image source={step.image} style={styles.hero} resizeMode="contain" />
        </Animated.View>

        <Animated.View style={[styles.card, { width: CARD_W, height: CARD_H, opacity: cardOpacity, transform: [{ translateY: cardY }] }]}>
          <Animated.Text style={[styles.title, { opacity: titleOpacity }]}>{step.title}</Animated.Text>
          <Animated.Text style={[styles.body,  { opacity: bodyOpacity }]}>{step.text}</Animated.Text>

          <Animated.View style={{ opacity: btnOpacity }}>
            <TouchableOpacity style={styles.button} activeOpacity={0.9} onPress={onNext}>
              <Text style={styles.buttonText}>{step.cta}</Text>
            </TouchableOpacity>
          </Animated.View>

          <View style={[styles.progressTrack, { width: PROGRESS_W }]}>
            <Animated.View
              style={[
                styles.progressBar,
                {
                  transform: [
                    { translateX: -PROGRESS_W / 2 },
                    { scaleX: progress },
                    { translateX: PROGRESS_W / 2 },
                  ],
                },
              ]}
            />
          </View>
        </Animated.View>
      </View>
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

  container: { 
    flex: 1, 
 
    alignItems: 'center', 
    justifyContent: 'flex-start',
    paddingTop: 0, 
  },

  heroWrap: { width: '100%', flexGrow: 1, alignItems: 'center', justifyContent: 'flex-end', paddingTop: 12, marginBottom: 40 },
  hero: { width: '86%', maxWidth: 380, height: 300 },

  card: {
    backgroundColor: CARD,
    borderRadius: 22,
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 18,
    alignSelf: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  title: { color: TEXT, fontSize: 22, fontWeight: '800', textAlign: 'center', marginBottom: 18 },
  body:  { color: SUBTEXT, fontSize: 16, lineHeight: 22, textAlign: 'center', marginBottom: 36 },

  button: {
    backgroundColor: BTN_GREEN,
    height: 54,
    width: 284,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  buttonText: { color: BTN_TEXT, fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },

  progressTrack: { height: 6, backgroundColor: PROGRESS_BG, borderRadius: 3, overflow: 'hidden' },
  progressBar:  { height: 6, backgroundColor: PROGRESS_FG, borderRadius: 3, width: '100%' },
});