import { StyleSheet, Text, View, TextInput, Button} from 'react-native';

export default function app() {
  return (
    <View style={styles.container}>
     <Text style={styles.texto}> Meu preimeiro APP </Text>


     <TextInput style={styles.input}
    placeholder="Meu primeiro APP"
    />

    <Button title= "Salvar"></Button>

  </View>
  );
} 

const styles = StyleSheet.create({
  texto:{
    fontSize: 30,
    color: '#2F4F4F'
  },

  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000"
  },

  input:{
    backgroundColor: "#C71585",
    textAlign: "center",
    width:"80%",
    borderRadius: 8,
    height: "25px"

  },



});
