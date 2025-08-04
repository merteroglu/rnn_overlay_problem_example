/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import * as React from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {TabView, SceneMap} from 'react-native-tab-view';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';

class FirstRoute extends React.PureComponent {
  render() {
    return <View style={{flex: 1, backgroundColor: 'red'}}>
      <TouchableOpacity
          style={{width: 100, height: 100, backgroundColor: 'blue'}}
          onPress={() => console.log('dfdgfgfg')}>
        <Text>dfdgfgfg</Text>
      </TouchableOpacity>
    </View>;
  }
}

class SecondRoute extends React.PureComponent {
  render() {
    return (
      <View style={{flex: 1, backgroundColor: 'blue'}}>
        <TouchableOpacity
          style={{width: 100, height: 100, backgroundColor: 'red'}}
          onPress={() => console.log('asdasd')}>
          <Text>asdsa</Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const renderScene = SceneMap({
  first: FirstRoute,
  second: SecondRoute,
});

const routes = [
  {key: 'first', title: 'First'},
  {key: 'second', title: 'Second'},
];

function App(): React.JSX.Element {
  const [index, setIndex] = React.useState(0);

  return (
    <GestureHandlerRootView style={{flex: 1}}>
      <SafeAreaProvider>
        <TabView
          navigationState={{index, routes}}
          renderScene={renderScene}
          onIndexChange={setIndex}
        />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

export default App;
