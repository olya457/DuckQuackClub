import { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  HOME: { openCategory?: boolean } | undefined;
  NICKNAMES: undefined;
  SAVED: undefined;
  INFO: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  ChooseSmile: undefined;
  Category: undefined;
  Tabs: NavigatorScreenParams<TabParamList>;
};
