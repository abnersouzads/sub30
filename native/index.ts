// A tarefa de GPS precisa ser definida no escopo global, antes do app montar:
// o iOS pode acordar o JS só pra entregar localizações em segundo plano.
import './src/lib/gps';
import 'expo-router/entry';
