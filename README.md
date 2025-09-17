# Timba - Mood-Based Playlist Generator 🎵

A React Native app built with Expo that generates curated playlists based on your mood input.

## Features

- **Mood Input**: Tell the app how you're feeling using natural language
- **Quick Suggestions**: Tap preset mood options like "Happy", "Chill", "Energetic"
- **Playlist Generation**: Get curated playlists that match your vibe
- **Simple Playback**: Basic play/pause and skip controls
- **Clean Design**: Minimalist iOS-style interface

## Tech Stack

- **React Native** with Expo Router for navigation
- **TypeScript** for type safety
- **Expo CLI** for development and building
- **React Native components** for UI (no external libraries)
- **Ionicons** for icons

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npx expo start
   ```

3. Open the app:
   - Press `i` to open in iOS Simulator
   - Press `a` to open in Android Emulator  
   - Scan QR code with Expo Go app on your device

## Project Structure

```
app/
├── (tabs)/           # Tab navigation screens
│   ├── index.tsx     # Home/welcome screen
│   └── explore.tsx   # Explore tab
├── mood-input.tsx    # Mood input screen
├── _layout.tsx       # Root layout
└── modal.tsx         # Modal screen
```

## Development

The app uses Expo Router for file-based navigation. Key screens:

- **Home Screen** (`app/(tabs)/index.tsx`): Welcome screen with "Start Vibing" button
- **Mood Input** (`app/mood-input.tsx`): Main input interface for mood description

## Next Steps

- [ ] Implement playlist preview screen
- [ ] Add music playback functionality  
- [ ] Connect to music streaming APIs
- [ ] Add mood-based playlist generation logic
- [ ] Implement user preferences and history

## Design System

- **Colors**: #333333 (text), #007AFF (primary), #aaaaaa (placeholder)
- **Typography**: SF Pro fonts, 17px base size
- **Styling**: iOS design patterns, rounded inputs, subtle shadows

## License

This project is for educational purposes.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
