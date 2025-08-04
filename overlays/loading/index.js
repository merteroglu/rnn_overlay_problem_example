import Loading from './loading';

Loading.screenName = 'com.myApp.LoadingScreen';
Loading.options = props => {
  return {
    layout: {
      componentBackgroundColor: '#ffffff00',
    },
    overlay: {
      interceptTouchOutside: false,
    },
  };
};
export default Loading;
