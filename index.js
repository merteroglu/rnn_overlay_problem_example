/**
 * @format
 */
import {Navigation} from 'react-native-navigation';

import App from './App';
import Loading from './overlays/loading';

Navigation.registerComponent('com.myApp.WelcomeScreen', () => App);
Navigation.registerComponent('com.myApp.LoadingScreen', () => Loading);
Navigation.events().registerAppLaunchedListener(() => {
  Navigation.setRoot({
    root: {
      stack: {
        children: [
          {
            component: {
              name: 'com.myApp.WelcomeScreen',
            },
          },
        ],
      },
    },
  }).then(() => {
    Navigation.showOverlay({
      component: {id: 'com.myApp.LoadingScreen', name: 'com.myApp.LoadingScreen'},
    });
  });
});
