import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  StatusBar,
  Dimensions,
  TouchableOpacity,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Share,
  Animated,
  Easing,
  ImageBackground,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useFocusEffect } from '@react-navigation/native';

const BG_OVERLAY = 'rgba(34, 38, 58, 0.4)';
const CARD = '#8062b1ff';
const TEXT = '#FFFFFF';
const SUBTEXT = 'rgba(255,255,255,0.85)';
const BTN_GREEN = '#d1a1e8ff';
const DOT = 'rgba(255,255,255,0.25)';
const DOT_ACTIVE = '#FFFFFF';

const ASSETS = {
  background: require('../assets/background.png'),
  logo: require('../assets/onb_duck_logo.png'),
  duck: require('../assets/home_duck.png'),
  smile_laugh: require('../assets/smile_laugh.png'),
  smile_sad: require('../assets/smile_sad.png'),
  smile_happy: require('../assets/smile_happy.png'),
  cat_party: require('../assets/cat_party.png'),
  cat_school: require('../assets/cat_school.png'),
  cat_love: require('../assets/cat_love.png'),
};

type SmileKey = 'laugh' | 'sad' | 'happy';

const TODAY_KEY = () => {
  const d = new Date();
  const mm = `${d.getMonth() + 1}`.padStart(2, '0');
  const dd = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
};
const STORAGE_SMILE_FOR_TODAY = (date: string) => `dailySmile:${date}`;
const STORAGE_JOKES_FOR_TODAY = (date: string) => `dailyJokes:${date}`;

const ALL_JOKES = [
  'If life is hard, it means you have a weak character.',
  'I’m not lazy, I’m just on a break between geniuses.',
  'Today is a great day… to do nothing.',
  'I don’t hate Monday, I just don’t like it.',
  'When your brain refuses to work, you need to reboot it with tea.',
  'I’m not late, I just arrived on time.',
  'People watch TV shows, and I’m in the refrigerator.',
  'Not all heroes wear capes, some just survived until Friday.',
  'My life is a comedy without a script.',
  'If I’m silent, it means I’m thinking about something stupid.',
  'Laughter prolongs life, so I’m officially immortal.',
  'If the day started with “oh” – it means it’s going to be fun.',
  "I have a plan, it's just that it's on vacation.",
  "Nobody's perfect. But I'm close.",
  'My philosophy is simple: eat, sleep, poop.',
  "If you can't find motivation — find a cookie.",
  'Sarcasm is my main talent after a vacation.',
  'Don\'t be afraid to be weird — normal people are boring.',
  "I'm not wrong — I'm just testing reality.",
  'If you want peace — give the duck coffee.',
  "I'm not weird, I'm a \"limited collection.\"",
  'The best solution to problems is a snack.',
  "Can't find the meaning of life? Maybe it's just at lunch.",
  'If I laugh alone — it means I remembered my decisions yesterday.',
  "I'm not a philosopher, but I think I want to sleep more.",
  "Positive is when even the alarm clock didn't ruin the day.",
  'My favorite sport is to pretend that everything is under control.',
  'If you fall, pretend to dance.',
  "Don't put off until tomorrow what you can't do at all.",
  "If the world is funny, I'm its leading duck.",
];

export default function HomeScreen() {
  const navigation = useNavigation();
  const [smile, setSmile] = useState<SmileKey | null>(null);
  const [jokes, setJokes] = useState<string[]>([]);
  const [page, setPage] = useState(0);
  const listRef = useRef<FlatList<string>>(null);

  const headO = useRef(new Animated.Value(0)).current;
  const headY = useRef(new Animated.Value(-12)).current;
  const topO = useRef(new Animated.Value(0)).current;
  const topY = useRef(new Animated.Value(12)).current;
  const botO = useRef(new Animated.Value(0)).current;
  const botY = useRef(new Animated.Value(12)).current;

  const runAnim = useCallback(() => {
    headO.setValue(0); headY.setValue(-12);
    topO.setValue(0); topY.setValue(12);
    botO.setValue(0); botY.setValue(12);
    Animated.sequence([
      Animated.parallel([
        Animated.timing(headO, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(headY, { toValue: 0, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.stagger(120, [
        Animated.parallel([
          Animated.timing(topO, { toValue: 1, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
          Animated.timing(topY, { toValue: 0, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        ]),
        Animated.parallel([
          Animated.timing(botO, { toValue: 1, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
          Animated.timing(botY, { toValue: 0, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        ]),
      ]),
    ]).start();
  }, [headO, headY, topO, topY, botO, botY]);

  useFocusEffect(useCallback(() => { runAnim(); }, [runAnim]));

  useEffect(() => {
    (async () => {
      const today = TODAY_KEY();
      const savedSmile = await AsyncStorage.getItem(STORAGE_SMILE_FOR_TODAY(today));
      if (savedSmile) setSmile(savedSmile as SmileKey);
      const saved = await AsyncStorage.getItem(STORAGE_JOKES_FOR_TODAY(today));
      if (saved) {
        try {
          const arr = JSON.parse(saved) as string[];
          if (Array.isArray(arr) && arr.length) setJokes(arr);
        } catch {}
      } else {
        let seed = 0;
        for (let i = 0; i < today.length; i++) seed = (seed * 31 + today.charCodeAt(i)) >>> 0;
        const rnd = () => {
          seed = (1103515245 * seed + 12345) % 0x80000000;
          return seed / 0x80000000;
        };
        const idxs = new Set<number>();
        while (idxs.size < 3 && idxs.size < ALL_JOKES.length) idxs.add(Math.floor(rnd() * ALL_JOKES.length));
        const picks = Array.from(idxs).map(i => ALL_JOKES[i]);
        setJokes(picks);
        await AsyncStorage.setItem(STORAGE_JOKES_FOR_TODAY(today), JSON.stringify(picks));
      }
    })();
  }, []);

  const onShare = async (text: string) => {
    try { await Share.share({ message: text }); } catch {}
  };

  const renderJoke = ({ item }: { item: string }) => (
    <View style={styles.jokeCardInner}>
      <View style={{ flex: 1 }}>
        <Text style={styles.jokeTitle}>Today's cracks:</Text>
        <Text style={styles.jokeText}>{item}</Text>
        <TouchableOpacity style={styles.shareBtn} activeOpacity={0.9} onPress={() => onShare(item)}>
          <Text style={styles.shareBtnText}>Share</Text>
        </TouchableOpacity>
      </View>
      <Image source={ASSETS.duck} style={styles.jokeDuck} resizeMode="contain" />
    </View>
  );

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { contentOffset, layoutMeasurement } = e.nativeEvent;
    const p = Math.round(contentOffset.x / layoutMeasurement.width);
    if (p !== page) setPage(p);
  };

  const headerSmileSrc =
    smile === 'laugh' ? ASSETS.smile_laugh :
    smile === 'sad'   ? ASSETS.smile_sad   :
    smile === 'happy' ? ASSETS.smile_happy : null;

  return (
    <ImageBackground source={ASSETS.background} style={styles.background} resizeMode="cover">
      <View style={styles.overlay} />
      <StatusBar barStyle="light-content" />
      <View style={styles.safeAreaShim}>
        <View style={styles.container}>
          <Animated.View style={[styles.header, { opacity: headO, transform: [{ translateY: headY }] }]}>
            <Image source={ASSETS.logo} style={styles.logo} resizeMode="contain" />
            <View style={styles.headerRight}>
              <Text style={styles.daysLabel}>Days:</Text>
              {headerSmileSrc ? <Image source={headerSmileSrc} style={styles.headerSmile} /> : null}
            </View>
          </Animated.View>

          <View style={styles.content}>
            <Animated.View style={[styles.topBlock, { opacity: topO, transform: [{ translateY: topY }] }]}>
              <Text style={styles.sectionTitle}>Today's cracks:</Text>
              <View style={styles.jokeCard}>
                <FlatList
                  ref={listRef}
                  horizontal
                  pagingEnabled
                  showsHorizontalScrollIndicator={false}
                  data={jokes.length ? jokes : ['Loading…', 'Loading…', 'Loading…']}
                  renderItem={renderJoke}
                  keyExtractor={(it, idx) => String(idx)}
                  onScroll={onScroll}
                />
                <View style={styles.pager}>
                  {[0, 1, 2].map(i => (
                    <View key={i} style={[styles.dot, page === i && styles.dotActive]} />
                  ))}
                </View>
              </View>
            </Animated.View>

            <Animated.View style={[styles.bottomBlock, { opacity: botO, transform: [{ translateY: botY }] }]}>
              <Text style={[styles.sectionTitle, { marginBottom: 10 }]}>Category:</Text>
              <View style={styles.categories}>
                {[
                  { key: 'party', img: ASSETS.cat_party },
                  { key: 'school', img: ASSETS.cat_school },
                  { key: 'love', img: ASSETS.cat_love },
                ].map(cat => (
                  <TouchableOpacity
                    key={cat.key}
                    style={styles.catItem}
                    activeOpacity={0.8}
                    onPress={() => (navigation.getParent() as any)?.navigate('Category', { category: cat.key })}
                  >
                    <Image source={cat.img} style={styles.catImg} resizeMode="contain" />
                  </TouchableOpacity>
                ))}
              </View>
            </Animated.View>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

const { width: W } = Dimensions.get('window');
const CARD_W = Math.min(360, W - 24);

const styles = StyleSheet.create({
  background: { flex: 1, width: '100%', height: '100%' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: BG_OVERLAY },
  safeAreaShim: { flex: 1, paddingTop: StatusBar.currentHeight, paddingHorizontal: 16 },
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD,
    borderRadius: 18,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 10,
  },
  logo: { width: 44, height: 44, borderRadius: 10 },
  headerRight: { flexDirection: 'row', alignItems: 'center', marginLeft: 10, flex: 1, justifyContent: 'space-between' },
  daysLabel: { color: SUBTEXT, fontSize: 14 },
  headerSmile: { width: 28, height: 28, marginLeft: 8 },
  content: { flex: 1, paddingBottom: 16 },
  topBlock: { marginTop: 60 },
  bottomBlock: { marginTop: 50 },
  sectionTitle: { color: TEXT, fontSize: 20, fontWeight: '800', textAlign: 'center', marginBottom: 12 },
  jokeCard: {
    alignSelf: 'center',
    width: CARD_W,
    height: 200,
    backgroundColor: CARD,
    borderRadius: 16,
    padding: 12,
  },
  jokeCardInner: { width: CARD_W - 24, height: 136, flexDirection: 'row' },
  jokeTitle: { color: TEXT, fontSize: 18, fontWeight: '800', marginBottom: 8 },
  jokeText: { color: SUBTEXT, fontSize: 15, lineHeight: 20, marginBottom: 12, paddingRight: 12 },
  shareBtn: { backgroundColor: BTN_GREEN, height: 40, width: 110, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  shareBtnText: { color: '#0B0F1A', fontWeight: '800' },
  jokeDuck: { width: 128, height: 128, alignSelf: 'flex-end' },
  pager: { position: 'absolute', left: 0, right: 0, bottom: 8, height: 10, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  dot: { width: 26, height: 6, borderRadius: 3, backgroundColor: DOT, marginHorizontal: 4 },
  dotActive: { backgroundColor: DOT_ACTIVE },
  categories: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 6, marginTop: 6 },
  catItem: { width: (CARD_W - 24) / 3, height: 72, backgroundColor: CARD, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  catImg: { width: 40, height: 40 },
});