import { View, Text, StyleSheet, FlatList} from 'react-native';

export default function History({historia}) {
 
  return (
    <View style={styles.container}>
      <Text style={{fontSize:20, marginBottom: 10}}>History</Text>
      <FlatList 
        data={historia}
        renderItem={({item}) => <Text>{item.key}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: 60,
    }
});