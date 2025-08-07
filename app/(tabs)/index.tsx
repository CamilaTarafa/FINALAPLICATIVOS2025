import Slider from '@react-native-community/slider';
import React, { useState } from 'react';
import { Button, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
type Language = 'es' | 'en';

type StatusKey = 'pending' | 'inProgress' | 'completed';

type TranslationKey =
  | 'greeting'
  | 'namePlaceholder'
  | 'updateGreeting'
  | 'textSize'
  | 'language'
  | 'spanish'
  | 'english'
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday'
  | 'saveMeta'
  | 'description'
  | 'name'
  | 'statusPending'
  | 'statusInProgress'
  | 'statusCompleted'
  | 'statusMeta'
  | 'statusMessageInProgress'
  | 'statusMessageCompleted'
  | 'metaSavedMessage';

const getTranslatedText = (key: TranslationKey, language: Language) => {
  const translations = {
    es: {
      greeting: `Hola, {$nombre}. Vamos a organizar tus metas de la semana`,
      namePlaceholder: 'Escribe tu nombre',
      updateGreeting: 'GUARDAR',
      textSize: 'Tamaño del Texto',
      language: 'Idioma',
      spanish: 'ESPAÑOL',
      english: 'INGLÉS',
      monday: 'Lunes',
      tuesday: 'Martes',
      wednesday: 'Miércoles',
      thursday: 'Jueves',
      friday: 'Viernes',
      saturday: 'Sábado',
      sunday: 'Domingo',
      saveMeta: 'Guardar Meta',
      description: 'Descripción',
      name: 'Nombre de la Meta',
      statusPending: 'Pendiente',
      statusInProgress: 'En Proceso',
      statusCompleted: 'Finalizado',
      statusMeta: 'Estado de la meta:',
      statusMessageInProgress: 'La meta está en progreso.',
      statusMessageCompleted: '¡Meta cumplida!',
      metaSavedMessage: 'Meta guardada correctamente',
    },
    en: {
      greeting: `Hello, {$nombre}. Let's schedule your weekly goals`,
      namePlaceholder: 'Enter your name',
      updateGreeting: 'SAVE',
      textSize: 'Text Size',
      language: 'Language',
      spanish: 'SPANISH',
      english: 'ENGLISH',
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday',
      saveMeta: 'Save Goal',
      description: 'Description',
      name: 'Goal Name',
      statusPending: 'Pending',
      statusInProgress: 'In Progress',
      statusCompleted: 'Completed',
      statusMeta: 'Goal status:',
      statusMessageInProgress: 'The goal is in progress.',
      statusMessageCompleted: 'Goal completed!',
      metaSavedMessage: 'Goal saved successfully',
    },
  };

  return translations[language][key];
};

export default function HomeScreen() {
  const [nombre, setNombre] = useState('');
  const [language, setLanguage] = useState<Language>('es');
  const [greeting, setGreeting] = useState('Diario de metas');
  const [fontSize, setFontSize] = useState(24);
  const [backgroundColor, setBackgroundColor] = useState('#fff');

  const actualizarSaludo = () => {
    const saludoConNombre = getTranslatedText('greeting', language).replace('{$nombre}', nombre);
    setGreeting(saludoConNombre);
  };

  const cambiarColorFondo = (color: string) => {
    setBackgroundColor(color);
  };

  const dias = [
    'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
  ] as TranslationKey[];

  const colores = [
    'lightyellow', 'lightgreen', 'lightblue',
    'lightcoral', 'lightpink', 'lightgoldenrodyellow', 'lightgray'
  ];

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={[styles.container, { backgroundColor }]}>
        <Text style={[styles.greetingText, { fontSize }]}>{greeting}</Text>

        <TextInput
          style={styles.input}
          placeholder={getTranslatedText('namePlaceholder', language)}
          value={nombre}
          onChangeText={setNombre}
        />

        <View style={{ alignItems: 'center', marginBottom: 10 }}>
          <Button
            title={getTranslatedText('updateGreeting', language)}
            onPress={actualizarSaludo}
          />

          <Text style={{ fontWeight: 'bold', marginTop: 5 }}>
            {getTranslatedText('textSize', language)}
          </Text>

          <Slider
            style={{ width: 200, height: 40 }}
            minimumValue={10}
            maximumValue={40}
            step={1}
            value={fontSize}
            onValueChange={setFontSize}
          />
        </View>

        <Text style={{ fontWeight: 'bold', marginBottom: 10 }}>
          {getTranslatedText('language', language)}
        </Text>
        <View style={styles.buttonContainer}>
          <View style={{ marginHorizontal: 10, flex: 1 }}>
            <Button title={getTranslatedText('spanish', language)} onPress={() => setLanguage('es')} color="#3498db" />
          </View>
          <View style={{ marginHorizontal: 10, flex: 1 }}>
            <Button title={getTranslatedText('english', language)} onPress={() => setLanguage('en')} color="#9b59b6" />
          </View>
        </View>

        {dias.map((dayKey, i) => (
          <View style={styles.diaContainer} key={dayKey}>
            <Button
              title={getTranslatedText(dayKey, language)}
              onPress={() => cambiarColorFondo(colores[i])}
              color="#34495e"
            />
            <MetaContenedor dia={getTranslatedText(dayKey, language)} language={language} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function MetaContenedor({ dia, language }: { dia: string, language: Language }) {
  const [meta, setMeta] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [estado, setEstado] = useState<StatusKey>('pending');
  const [mensaje, setMensaje] = useState('');

  const guardarMeta = () => {
    setMensaje(getTranslatedText('metaSavedMessage', language));
  };

  return (
    <View style={styles.metaBox}>
      <TextInput
        style={styles.input}
        placeholder={getTranslatedText('name', language)}
        value={meta}
        onChangeText={setMeta}
      />

      <TextInput
        style={styles.input}
        placeholder={getTranslatedText('description', language)}
        value={descripcion}
        onChangeText={setDescripcion}
      />

      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 }}>
        <View style={{ marginHorizontal: 5, flex: 1 }}>
          <Button title={getTranslatedText('saveMeta', language)} onPress={guardarMeta} color="#4CAF50" />
        </View>
        <View style={{ marginHorizontal: 5, flex: 1 }}>
          <Button title={getTranslatedText('statusPending', language)} onPress={() => setEstado('pending')} color="#f39c12" />
        </View>
        <View style={{ marginHorizontal: 5, flex: 1 }}>
          <Button title={getTranslatedText('statusInProgress', language)} onPress={() => setEstado('inProgress')} color="#2980b9" />
        </View>
        <View style={{ marginHorizontal: 5, flex: 1 }}>
          <Button title={getTranslatedText('statusCompleted', language)} onPress={() => setEstado('completed')} color="#27ae60" />
        </View>
      </View>

      {mensaje !== '' && (
        <Text style={{ marginTop: 8, fontWeight: 'bold', color: '#2c3e50' }}>{mensaje}</Text>
      )}

      <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
        <View
          style={{
            width: 12,
            height: 12,
            borderRadius: 6,
            marginRight: 6,
            backgroundColor:
              estado === 'pending' ? '#f39c12' :
              estado === 'inProgress' ? '#2980b9' :
              '#27ae60',
          }}
        />
        <Text style={{ fontWeight: 'bold' }}>
          {estado === 'pending' && getTranslatedText('statusPending', language)}
          {estado === 'inProgress' && getTranslatedText('statusInProgress', language)}
          {estado === 'completed' && getTranslatedText('statusCompleted', language)}
        </Text>
      </View>

      {estado === 'inProgress' && (
        <Text style={{ color: 'orange', marginTop: 5 }}>
          {getTranslatedText('statusMessageInProgress', language)}
        </Text>
      )}
      {estado === 'completed' && (
        <Text style={{ color: 'green', marginTop: 5 }}>
          {getTranslatedText('statusMessageCompleted', language)}
        </Text>
      )}

      {meta ? <Text>{`Meta: ${meta}, Descripción: ${descripcion}`}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
    marginTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  greetingText: {
    fontSize: 24,
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: '600',
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    width: 220,
    paddingHorizontal: 15,
    marginBottom: 20,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    width: '80%',
  },
  diaContainer: {
    marginVertical: 20,
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  metaBox: {
    marginTop: 15,
  },
});
