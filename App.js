import React from 'react';
import {View, Text} from 'react-native';


function App() {
  return(
<View style={{backgroundColor: '#7bff66', paddingLeft: 25}}>
  <View style={{backgroundColor:'red', height: '20%', width: '85%', marginBottom: '7%', marginTop: '20%', borderWidth: 4, borderTopLeftRadius: 15, borderTopRightRadius: 15}}>
<Text>COMPONENTE VIEW</Text>
  </View>
  <View style={{backgroundColor: 'yellow', height: '60%', width: '85%', marginBottom: '7%', borderWidth: 4}}>
<Text>Gabagool</Text>
  </View>
  <View style={{backgroundColor: 'grey', height: '10%', width: '85%', marginBottom: '7%', borderWidth: 4, borderBottomLeftRadius: 15, borderBottomRightRadius: 15}}>
<Text>Mateus Hilberath Costa</Text>
<Text>27/02/2026</Text>
  </View>
</View>
  );
}
export default App;