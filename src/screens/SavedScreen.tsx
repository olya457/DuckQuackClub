import React, { useCallback, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Share,
  Alert,
  Animated,
  Easing,
  ImageBackground, 
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';

const BG_OVERLAY = 'rgba(34, 38, 58, 0.4)'; 
const CARD = '#9d4ba3ff';
const TEXT = '#FFFFFF';
const SUBTEXT = 'rgba(255,255,255,0.85)';
const BTN_GREEN = '#d1a1e8ff';
const OUTLINE = 'rgba(255,255,255,0.22)';

const ASSETS = {
  background: require('../assets/background.png'), 
  duck: require('../assets/home_duck.png'),
};

type SavedItem = {
  category: 'party' | 'school' | 'friends';
  text: string;
  date?: string;
};

const STORAGE_SAVED = 'category:saved-jokes';

function fmtDate(iso?: string) {
  if (!iso) {
    const d = new Date();
    return d.toLocaleDateString?.() || '—';
  }
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString?.() || iso;
}

export default function SavedScreen() {
  const [items, setItems] = useState<SavedItem[]>([]);

  const headOpacity = useRef(new Animated.Value(0)).current;
  const headY = useRef(new Animated.Value(-12)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const contentY = useRef(new Animated.Value(12)).current;

  const load = useCallback(async () => {
    const raw = await AsyncStorage.getItem(STORAGE_SAVED);
    if (!raw) { setItems([]); return; }
    try {
      const arr = JSON.parse(raw) as SavedItem[];
      setItems([...arr].reverse());
    } catch {
      setItems([]);
    }
  }, []);

  const runAnim = useCallback(() => {
    headOpacity.setValue(0);
    headY.setValue(-12);
    contentOpacity.setValue(0);
    contentY.setValue(12);
    Animated.sequence([
      Animated.parallel([
        Animated.timing(headOpacity, { toValue: 1, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(headY, { toValue: 0, duration: 320, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(contentOpacity, { toValue: 1, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        Animated.timing(contentY, { toValue: 0, duration: 360, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
      ]),
    ]).start();
  }, [headOpacity, headY, contentOpacity, contentY]);

  useFocusEffect(useCallback(() => {
    load();
    runAnim();
  }, [load, runAnim]));

  const onShare = async (t: string) => { try { await Share.share({ message: t }); } catch {} };

  const onDelete = async (idx: number) => {
    Alert.alert('Delete joke?', 'Action cannot be undone', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          const raw = await AsyncStorage.getItem(STORAGE_SAVED);
          let arr: SavedItem[] = [];
          if (raw) { try { arr = JSON.parse(raw); } catch {} }
          const originalIndex = arr.length - 1 - idx;
          arr.splice(originalIndex, 1);
          await AsyncStorage.setItem(STORAGE_SAVED, JSON.stringify(arr));
          load();
        }
      }
    ]);
  };

  const renderItem = ({ item, index }: { item: SavedItem; index: number }) => (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.date}>{fmtDate(item.date)}</Text>
        <Text style={styles.joke}>{item.text}</Text>
        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.shareBtn} activeOpacity={0.9} onPress={() => onShare(item.text)}>
            <Text style={styles.shareBtnText}>Share</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.savedBtn} activeOpacity={0.9} onPress={() => onDelete(index)}>
            <Text style={styles.savedBtnText}>Saved</Text>
          </TouchableOpacity>
        </View>
      </View>
      <Image source={ASSETS.duck} style={styles.duck} resizeMode="contain" />
    </View>
  );

  return (
    <ImageBackground source={ASSETS.background} style={styles.background} resizeMode="cover">
      <View style={styles.overlay} />
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safeAreaShim}>
        <Animated.View style={[styles.header, { opacity: headOpacity, transform: [{ translateY: headY }] }]}>
          <Text style={styles.headerTitle}>SAVED</Text>
        </Animated.View>
        {items.length === 0 ? (
          <Animated.View style={[styles.emptyWrap, { opacity: contentOpacity, transform: [{ translateY: contentY }] }]}>
            <Text style={styles.emptyText}>No saved jokes</Text>
          </Animated.View>
        ) : (
          <Animated.View style={{ flex: 1, opacity: contentOpacity, transform: [{ translateY: contentY }] }}>
            <FlatList
              data={items}
              keyExtractor={(it, idx) => `${it.category}-${idx}-${it.text.slice(0, 10)}`}
              renderItem={renderItem}
              contentContainerStyle={styles.listContent}
            />
          </Animated.View>
        )}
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
  listContent: { paddingTop: 28, paddingHorizontal: 16, paddingBottom: 24 },
  emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { color: SUBTEXT },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: CARD,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: OUTLINE,
    padding: 12,
    marginBottom: 14,
  },
  date: { color: SUBTEXT, fontSize: 12, marginBottom: 8 },
  joke: { color: TEXT, lineHeight: 20, marginRight: 10 },
  btnRow: { flexDirection: 'row', columnGap: 10, marginTop: 12 },
  shareBtn: {
    backgroundColor: BTN_GREEN,
    borderRadius: 10,
    height: 36,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shareBtnText: { color: '#0B0F1A', fontWeight: '800' },
  savedBtn: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    height: 36,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  savedBtnText: { color: TEXT, fontWeight: '800' },
  duck: { width: 72, height: 72, marginLeft: 6 },
});