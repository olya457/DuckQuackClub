import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  FlatList,
  Share,
  StatusBar,
  SafeAreaView,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Animated,
  Easing,
  ImageBackground,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Category'>;

const BG_OVERLAY = 'rgba(34, 38, 58, 0.4)';
const CARD = '#9d4ba3ff';
const TEXT = '#FFFFFF';
const SUBTEXT = 'rgba(255,255,255,0.85)';
const BTN_GREEN = '#d1a1e8ff';
const OUTLINE = 'rgba(255,255,255,0.25)';

const ASSETS = {
  background: require('../assets/background.png'),
  duck: require('../assets/home_duck.png'),
};

type CategoryKey = 'party' | 'school' | 'friends';

const TITLES: Record<CategoryKey, string> = {
  party: 'Party',
  school: 'School',
  friends: 'Friends',
};

const PARTY = [
  'If the party is quiet, it means I haven’t arrived yet.',
  'I don’t drink, I savor the atmosphere.',
  'My favorite dance is to avoid stupid questions.',
  'After the second glass, the magic begins — I start singing.',
  '“Another one?” is the most dangerous phrase in the history of parties.',
  'My toast: let the glasses not fall, but only us.',
  'If you don’t remember the party — it means it was a success.',
  'I don’t dance — I just survive rhythmically.',
  'Dancing is when the body says “yes” and dignity says “no.”',
  'My energy level depends on the volume of the music.',
  'Don’t call me “duck” after the third glass — I’m already DJ Duck.',
  'I wasn’t late, I was waiting for my moment.',
  'The main rule of the party: don’t ask where I got the confetti.',
  "If you didn't see me, I just merged into the crowd of the per.",
  'Today we drink for those who quacked yesterday.',
  'My hobby is winning board games without rules.',
  'A party without nonsense is just a meeting.',
  "Aren't you dancing? Then sit down and applaud!",
  "If you heard the quacking, then I'm already here.",
  'A quiet party is until the duck turns on Bluetooth.',
];

const SCHOOL = [
  'I don’t cheat — I just trust my friends.',
  'I did my homework, but she didn’t want to come.',
  'Math is when numbers offend.',
  'My IQ is like Wi-Fi — either it’s there or it’s not.',
  'The teacher asks: “Who’s smart?” — I look out the window.',
  'I don’t skip class — I study freedom.',
  'When the teacher says “test,” I hear “panic.”',
  'The best moment of the lesson is the bell.',
  'I didn’t forget my notebook, he just decided to rest at home.',
  'If the test is easy — it means I’m sleeping.',
  'My homework is in a better place now — in the basket.',
  'I don’t answer because I’m giving others a chance.',
  'Teacher: “Who’s making noise?” — Me: “Nature!”',
  'I got a bad grade because my pen was stressed.',
  'I’m not lazy — I’m learning to save my energy.',
  'Report card is my favorite horror.',
  'Lessons are like winter: long, cold and unpredictable.',
  "If your brain doesn't work, just crack.",
  'My plan for the lesson: survive.',
  'Whoever knows the answer has betrayed the class.',
];

const FRIENDS = [
  'True friends don’t judge — they laugh louder.',
  'If I’m silent — it means I’m thinking about how to prank you.',
  'Friendship is when you can laugh for no reason.',
  'You’re my Wi-Fi — life doesn’t work without you.',
  'Friends are those who saw me in the morning and survived.',
  'Together, even boredom becomes a show.',
  'If I say “don’t be angry” — get ready.',
  'Friends are those who see you getting angry and add gas.',
  'I don’t need therapy, I have a chat with friends.',
  'If I fall — don’t help, take off your glasses.',
  'We don’t fight, we just noisily clarify.',
  'Friendship is when you can be a full-time idiot.',
  "I don't need new friends — the old ones haven't recovered from our jokes yet.",
  "If I said “you're cool” — that's a compliment.",
  'Friends are those who laugh when you say something stupid.',
  "Without friends, it's not even fun to drink coffee — there's no one to complain to.",
  "We don't gossip, we just analyze people.",
  'Friendship is when one phrase “remember then” and tears come.',
  'Friends are a family chosen by a sense of humor.',
  'With friends, even defeat looks like victory.',
];

const { width: W, height: H } = Dimensions.get('window');
const PAGE_W = W;
const CARD_W = Math.min(360, W - 28);
const CARD_H = Math.min(420, H * 0.58);

const STORAGE_SAVED = 'category:saved-jokes';

export default function CategoryScreen({ navigation, route }: Props) {
  const category: CategoryKey = (route.params as any)?.category ?? 'party';

  const data = useMemo(() => {
    switch (category) {
      case 'school':
        return SCHOOL;
      case 'friends':
        return FRIENDS;
      default:
        return PARTY;
    }
  }, [category]);

  const title = TITLES[category];
  const [page, setPage] = useState(0);
  const [savedSet, setSavedSet] = useState<Set<string>>(new Set());
  const listRef = useRef<FlatList<string>>(null);

  const headO = useRef(new Animated.Value(0)).current;
  const headY = useRef(new Animated.Value(-14)).current;
  const cardO = useRef(new Animated.Value(0)).current;
  const cardY = useRef(new Animated.Value(14)).current;
  const cardS = useRef(new Animated.Value(0.96)).current;

  const runAnim = useCallback(() => {
    headO.setValue(0);
    headY.setValue(-14);
    cardO.setValue(0);
    cardY.setValue(14);
    cardS.setValue(0.96);
    Animated.sequence([
      Animated.parallel([
        Animated.timing(headO, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(headY, { toValue: 0, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(cardO, { toValue: 1, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(cardY, { toValue: 0, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(cardS, { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
    ]).start();
  }, [headO, headY, cardO, cardY, cardS]);

  const bounceCard = useCallback(() => {
    Animated.sequence([
      Animated.timing(cardS, { toValue: 0.98, duration: 120, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      Animated.timing(cardS, { toValue: 1, duration: 220, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
  }, [cardS]);

  useFocusEffect(
    useCallback(() => {
      runAnim();
      return () => {};
    }, [runAnim])
  );

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(STORAGE_SAVED);
      if (raw) {
        try {
          const arr = JSON.parse(raw) as Array<{ category: CategoryKey; text: string }>;
          const s = new Set(arr.filter(x => x.category === category).map(x => x.text));
          setSavedSet(s);
        } catch {}
      }
    })();
  }, [category]);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const p = Math.round(e.nativeEvent.contentOffset.x / PAGE_W);
    if (p !== page) setPage(p);
    bounceCard();
  };

  const onShare = async (text: string) => {
    try {
      await Share.share({ message: text });
    } catch {}
  };

  const toggleSave = async (text: string) => {
    const next = new Set(savedSet);
    if (next.has(text)) next.delete(text);
    else next.add(text);
    setSavedSet(next);
    const raw = await AsyncStorage.getItem(STORAGE_SAVED);
    let arr: Array<{ category: CategoryKey; text: string }> = [];
    if (raw) {
      try {
        arr = JSON.parse(raw);
      } catch {}
    }
    arr = arr.filter(x => !(x.category === category && x.text === text));
    if (next.has(text)) arr.push({ category, text });
    await AsyncStorage.setItem(STORAGE_SAVED, JSON.stringify(arr));
  };

  const renderPage = ({ item, index }: { item: string; index: number }) => {
    const saved = savedSet.has(item);
    return (
      <View style={{ width: PAGE_W, alignItems: 'center', justifyContent: 'center' }}>
        <Animated.View style={[styles.card, { opacity: cardO, transform: [{ translateY: cardY }, { scale: cardS }] }]}>
          <Image source={ASSETS.duck} style={styles.duck} resizeMode="contain" />
          <View style={styles.dash} />
          <Text style={styles.counter}>{`${index + 1}/${data.length}`}</Text>
          <Text style={styles.caption}>Today's cracks:</Text>
          <Text style={styles.joke}>{item}</Text>
          <View style={styles.btnRow}>
            <TouchableOpacity style={styles.btnShare} activeOpacity={0.9} onPress={() => onShare(item)}>
              <Text style={styles.btnShareText}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.btnSave, saved && styles.btnSaved]}
              activeOpacity={0.9}
              onPress={() => toggleSave(item)}
            >
              <Text style={[styles.btnSaveText, saved && styles.btnSavedText]}>{saved ? 'Saved' : 'Save'}</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    );
  };

  return (
    <ImageBackground source={ASSETS.background} style={styles.background} resizeMode="cover">
      <View style={styles.overlay} />
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaShim}>
        <Animated.View style={[styles.header, { paddingTop: 30, opacity: headO, transform: [{ translateY: headY }] }]}>
          <TouchableOpacity onPress={() => navigation.goBack()} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Text style={styles.back}>{'‹'}</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{title}</Text>
          <View style={{ width: 24 }} />
        </Animated.View>
        <View style={styles.content}>
          <FlatList
            ref={listRef}
            data={data}
            keyExtractor={(t, i) => `${i}`}
            renderItem={renderPage}
            horizontal
            pagingEnabled
            snapToInterval={PAGE_W}
            decelerationRate="fast"
            snapToAlignment="center"
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onScrollEnd}
          />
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
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingHorizontal: 16, 

  },
  back: { color: TEXT, fontSize: 28, width: 24 },
  headerTitle: { flex: 1, textAlign: 'center', color: TEXT, fontSize: 24, fontWeight: '800' },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  card: {
    width: CARD_W,
    height: CARD_H,
    backgroundColor: CARD,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: OUTLINE,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  duck: { width: 170, height: 170, marginTop: 6, marginBottom: 8 },
  dash: { width: '100%', height: 1, backgroundColor: OUTLINE, marginBottom: 8 },
  counter: { color: TEXT, fontSize: 12, fontWeight: '800', marginBottom: 8 },
  caption: { color: TEXT, fontSize: 16, fontWeight: '800', marginBottom: 6, textAlign: 'center' },
  joke: { color: SUBTEXT, textAlign: 'center', fontSize: 15, lineHeight: 20, marginHorizontal: 6, marginBottom: 16 },
  btnRow: { flexDirection: 'row', columnGap: 12 },
  btnShare: {
    backgroundColor: BTN_GREEN,
    height: 40,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnShareText: { color: '#0B0F1A', fontWeight: '800' },
  btnSave: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: OUTLINE,
    height: 40,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnSaveText: { color: TEXT, fontWeight: '800' },
  btnSaved: { backgroundColor: 'rgba(255,255,255,0.08)', borderColor: 'transparent' },
  btnSavedText: { color: TEXT },
});