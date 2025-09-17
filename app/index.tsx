import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function HomeScreen() {
  const [moodText, setMoodText] = useState('');

  const handleSubmit = () => {
    if (moodText.trim()) {
      // TODO: Generate playlist based on mood
      console.log('Mood submitted:', moodText);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      
      {/* Status Bar Area - mimicking iPhone status bar */}
      <View style={styles.statusBar}>
        <Text style={styles.timeText}>9:41</Text>
        <View style={styles.statusIcons}>
          <View style={styles.signalBars}>
            <View style={[styles.bar, { height: 4 }]} />
            <View style={[styles.bar, { height: 6 }]} />
            <View style={[styles.bar, { height: 8 }]} />
            <View style={[styles.bar, { height: 10 }]} />
          </View>
          <Ionicons name="wifi" size={16} color="black" style={styles.wifiIcon} />
          <View style={styles.battery}>
            <View style={styles.batteryLevel} />
          </View>
        </View>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.appTitle}>Timba</Text>
      </View>

      <KeyboardAvoidingView 
        style={styles.content} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Main Content Area */}
        <View style={styles.centerContent}>
          {/* Main Question Title */}
          <View style={styles.questionContainer}>
            <Text style={styles.questionText}>What&apos;re you feeling today?</Text>
          </View>
          
          {/* Input Section */}
          <View style={styles.inputContainer}>
            <View style={styles.searchWrapper}>
              <TextInput
                style={styles.textInput}
                placeholder="All you need to do is ask :)"
                placeholderTextColor="#aaaaaa"
                value={moodText}
                onChangeText={setMoodText}
                returnKeyType="send"
                onSubmitEditing={handleSubmit}
                autoCapitalize="none"
                autoCorrect={false}
              />
              <TouchableOpacity 
                style={[
                  styles.submitButton,
                  moodText.length > 0 && styles.submitButtonActive
                ]}
                onPress={handleSubmit}
                activeOpacity={0.7}
              >
                <Ionicons 
                  name="arrow-up" 
                  size={14} 
                  color={moodText.length > 0 ? "#fff" : "#333"} 
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 4,
    height: 44,
  },
  timeText: {
    fontSize: 17,
    fontWeight: '600',
    color: 'black',
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  signalBars: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  bar: {
    width: 3,
    backgroundColor: 'black',
    borderRadius: 1,
  },
  wifiIcon: {
    marginLeft: 2,
  },
  battery: {
    width: 27,
    height: 13,
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 2,
    marginLeft: 2,
    position: 'relative',
  },
  batteryLevel: {
    position: 'absolute',
    left: 1,
    top: 1,
    bottom: 1,
    width: '80%',
    backgroundColor: 'black',
    borderRadius: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginTop: 8,
  },
  appTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333333',
    textAlign: 'center',
    letterSpacing: -0.43,
    lineHeight: 22,
  },
  content: {
    flex: 1,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginTop: -120, // Adjust to center the input better
  },
  questionContainer: {
    alignItems: 'center',
    marginBottom: 64,
  },
  questionText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0088FF',
    textAlign: 'center',
    lineHeight: 37.5, // 28 * 1.34 = 37.52
    maxWidth: 218,
    fontFamily: 'System',
  },
  inputContainer: {
    alignItems: 'center',
  },
  searchWrapper: {
    backgroundColor: 'rgba(116, 116, 128, 0.08)',
    borderRadius: 100,
    borderWidth: 0.5,
    borderColor: '#d9d9d9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 10,
    paddingVertical: 10,
    width: 370, // Match Figma width
    maxWidth: '100%',
  },
  textInput: {
    flex: 1,
    fontSize: 17,
    color: '#333333',
    fontWeight: '400',
    lineHeight: 22,
    paddingVertical: 0,
    fontFamily: 'System', // iOS system font
  },
  submitButton: {
    backgroundColor: '#eeeeee',
    borderRadius: 100,
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  submitButtonActive: {
    backgroundColor: '#0088FF',
  },
});