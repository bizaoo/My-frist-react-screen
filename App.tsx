
import { StyleSheet, Text, View, TextInput, Button} from 'react-native';

export default function app() {
  return (
    <View style={styles.container}>
     <Text style={styles.texto}> Escreva sua palavra favorita Abaixo </Text>


     <TextInput style={styles.input}
    placeholder="Digite aqui!"
    />

    <Button title= "Salvar"></Button>

 <View style={styles.footer}>
        <Text style={styles.footerText}> 67 67 67 67 67 67 67 67 67 67 67 67 67 67 67 67 67</Text>
      </View>
    </View>

  );
} 

const styles = StyleSheet.create({
  texto:{
    fontSize: 25,
    color: '#cafaf7',
    marginBottom: 20,
    backgroundColor: "rgba(43, 57, 120, 0.5)",
    borderRadius: 100,
    textAlign: "center"
  },

  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#36bbe3"
  },

  input:{
    backgroundColor: "#2b3978",
    color: "#cafaf7",
    textAlign: "center",
    width:"80%",
    borderRadius: 100,
    height: 40,
    marginBottom: 20

  },

 footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: "rgba(10, 10, 10, 0.5)",
    paddingVertical: 15,
    alignItems: 'center'
  },
  footerText: {
    color: '#fff',
    fontSize: 14
  }

});
