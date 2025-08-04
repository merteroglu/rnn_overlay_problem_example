import React, {useCallback, useEffect, useLayoutEffect} from 'react';
import {BackHandler, Keyboard} from 'react-native';
import LoadingComp from '../../components/Loading';

const Loading = ({shown, loadingMessage}) => {
  const hardwareBackPressCustom = useCallback(() => {
    return shown;
  }, [shown]);

  useLayoutEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      hardwareBackPressCustom,
    );
    return () => {
      backHandler.remove();
    };
  });

  useEffect(() => {
    Keyboard.dismiss();
  }, [shown]);

  return shown && <LoadingComp message={loadingMessage} />;
};
export default Loading;
