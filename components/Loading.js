import React from 'react';
import {ActivityIndicator, StyleSheet, View} from 'react-native';

const styles = () =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#0000007a',
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: 16,
    },
    text: {
      marginTop: 12,
    },
    full: {
      ...StyleSheet.absoluteFillObject,
    },
  });

const Loading = ({full}) => {
  const style = styles();
  return (
    <View style={[style.container, full && style.full]}>
      <ActivityIndicator color="#fff" size="large" />
    </View>
  );
};

export default Loading;
