import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Dimensions, StatusBar, ImageBackground } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ChooseSmile'>;

const BG_OVERLAY = 'rgba(34, 38, 58, 0.4)';
const CARD = '#8062b1ff';
const TEXT = '#FFFFFF';
const SUBTEXT = 'rgba(255,255,255,0.85)';
const BTN_GREEN = '#d1a1e8ff';
const BTN_TEXT = '#0B0F1A';

const ASSETS = {
  background: require('../assets/background.png'), 
  laugh: require('../assets/smile_laugh.png'),
  sad: require('../assets/smile_sad.png'),
  happy: require('../assets/smile_happy.png'),
};

type SmileKey = 'laugh' | 'sad' | 'happy';

const TODAY_KEY = () => {
  const d = new Date();
  const mm = `${d.getMonth() + 1}`.padStart(2, '0');
  const dd = `${d.getDate()}`.padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
};
const STORAGE_KEY_FOR_TODAY = (date: string) => `dailySmile:${date}`;
const STORAGE_KEY_LAST = 'dailySmile:last';

export default function ChooseSmileScreen({ navigation }: Props) {
  const { width: W } = Dimensions.get('window');
  const CARD_W = Math.min(360, W - 24);

  const [selected, setSelected] = useState<SmileKey | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      const today = TODAY_KEY();
      const savedToday = await AsyncStorage.getItem(STORAGE_KEY_FOR_TODAY(today));
      if (savedToday) setSelected(savedToday as SmileKey);
      setReady(true);
    };
    load();
  }, []);

  const items = useMemo(
    () => [
      { id: 'laugh' as SmileKey, src: ASSETS.laugh },
      { id: 'sad' as SmileKey, src: ASSETS.sad },
      { id: 'happy' as SmileKey, src: ASSETS.happy },
    ],
    []
  );

  const onPick = (id: SmileKey) => setSelected(id);

  const onContinue = async () => {
    if (!selected) return;
    const today = TODAY_KEY();
    await AsyncStorage.setItem(STORAGE_KEY_FOR_TODAY(today), selected);
    await AsyncStorage.setItem(STORAGE_KEY_LAST, JSON.stringify({ date: today, value: selected }));

    navigation.navigate('Tabs', {
      screen: 'HOME',
      params: { openCategory: true },
    });
  };

  if (!ready) return null;

  return (
    <ImageBackground source={ASSETS.background} style={styles.background} resizeMode="cover">
      <View style={styles.overlay} />
      <StatusBar barStyle="light-content" />
      <View style={styles.wrap}>
        <View style={[styles.card, { width: CARD_W }]}>
          <Text style={styles.title}>Hello, choose smile:</Text>

          <View style={styles.grid}>
            <TouchableOpacity onPress={() => onPick('laugh')} activeOpacity={0.9} style={styles.emoteTop}>
              <Image source={ASSETS.laugh} style={[styles.emoteImg, selected && selected !== 'laugh' ? styles.dim : null]} />
            </TouchableOpacity>

            <View style={styles.emoteRow}>
              <TouchableOpacity onPress={() => onPick('sad')} activeOpacity={0.9} style={styles.emoteCell}>
                <Image source={ASSETS.sad} style={[styles.emoteImg, selected && selected !== 'sad' ? styles.dim : null]} />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => onPick('happy')} activeOpacity={0.9} style={styles.emoteCell}>
                <Image source={ASSETS.happy} style={[styles.emoteImg, selected && selected !== 'happy' ? styles.dim : null]} />
              </TouchableOpacity>
            </View>
          </View>

          {selected ? (
            <TouchableOpacity style={styles.btn} activeOpacity={0.9} onPress={onContinue}>
              <Text style={styles.btnText}>CONTINUE</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.btnPlaceholder} />
          )}

          <View style={styles.progressTrack}>
            <View style={styles.progressBar} />
          </View>
        </View>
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
  wrap: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
  },

  card: {
    backgroundColor: CARD,
    borderRadius: 22,
    paddingHorizontal: 22,
    paddingTop: 22,
    paddingBottom: 20,
    alignItems: 'center',
    alignSelf: 'center',
  },

  title: { color: TEXT, fontSize: 20, fontWeight: '800', textAlign: 'center', marginBottom: 18 },

  grid: { width: '100%', alignItems: 'center', marginBottom: 24 },
  emoteTop: { marginBottom: 14 },
  emoteRow: { flexDirection: 'row', columnGap: 26 },
  emoteCell: {},
  emoteImg: { width: 84, height: 84 },
  dim: { opacity: 0.35 },

  btn: {
    backgroundColor: BTN_GREEN,
    height: 54,
    width: 284,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  btnText: { color: BTN_TEXT, fontSize: 16, fontWeight: '800', letterSpacing: 0.5 },
  btnPlaceholder: { height: 54, width: 284, marginBottom: 18, borderRadius: 16 },

  progressTrack: { height: 6, backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 3, overflow: 'hidden', width: 120 },
  progressBar: { height: 6, backgroundColor: '#FFFFFF', borderRadius: 3, width: 40 },
});