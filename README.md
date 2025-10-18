# iPod React

A classic iPod interface built with React.js that mimics the original iPod functionality and design.

## Features

✅ **Circular Menu Navigation** - Click and hold on the control wheel and move your mouse in a circular fashion to navigate through menu items

✅ **Center Button Navigation** - Click the center button to enter selected menu items

✅ **Menu System** - Navigate through multiple menu levels including:

- Music (with submenu: All Songs, Artists, Albums, Playlists)
- Photos
- Videos
- Extras (Games, Notes, Clock, Contacts, Calendar)
- Settings

✅ **Back Navigation** - Use the MENU button to go back to the previous menu level

✅ **Authentic Design** - Classic iPod look with:

- Retro screen with green text and scanline effects
- Circular control wheel with proper button layout
- Realistic shadows and gradients

✅ **Responsive Controls** -

- Previous/Next buttons for menu navigation
- Play/Pause button
- Touch-friendly interface

## How to Use

1. **Navigate Menus**: Click and hold the white circular area and drag your mouse in a circular motion to scroll through menu items
2. **Select Items**: Click the center button to enter the highlighted menu option
3. **Go Back**: Click the "MENU" button to return to the previous menu
4. **Alternative Navigation**: Use the Previous (⏮) and Next (⏭) buttons for menu navigation

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd iPod-react
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
iPod-react/
├── public/
│   ├── index.html          # HTML template
│   ├── manifest.json       # Web app manifest
│   └── robots.txt          # Robots configuration
├── src/
│   ├── App.js              # Main App component
│   ├── Ipod.js             # Main iPod component with control logic
│   ├── Screen.js           # Screen component that renders different views
│   ├── Home.js             # Home screen component
│   ├── Music.js            # Music screen component
│   ├── MyMusic.js          # MyMusic submenu component
│   ├── Artists.js          # Artists submenu component
│   ├── Games.js            # Games screen component
│   ├── Settings.js         # Settings screen component
│   ├── index.js            # Entry point
│   ├── index.css           # Global styling
│   └── assets/
│       ├── images/         # Image assets
│       └── music/          # Music files
├── package.json            # Project dependencies and scripts
└── README.md               # Project documentation
```

## Technologies Used

- **React.js 18.2.0** - Main framework
- **Create React App** - Build tooling and development setup
- **CSS3** - Styling with gradients, shadows, and animations
- **Pointer Events API** - For circular drag navigation
- **React Hooks** - useState, useRef, useCallback for state management

## Key Implementation Details

### Circular Navigation

The circular menu navigation is implemented using the Pointer Events API to track mouse movement and calculate angles from the center of the control wheel. The angle differences determine whether to move forward or backward in the menu.

### State Management

The app uses React hooks to manage:

- Current view/screen
- Selected menu item
- Menu history for back navigation
- Dragging state for the control wheel

### Visual Effects

- Retro green-on-black screen with scanline animations
- Realistic iPod body with shadows and gradients
- Button press feedback with scale transformations
- Smooth transitions between menu states

## Future Enhancements

- [ ] Add actual music playback functionality
- [ ] Implement photo viewing capabilities
- [ ] Add more games and extras
- [ ] Include volume control
- [ ] Add keyboard shortcuts
- [ ] Implement local storage for settings

## Contributing

Feel free to contribute to this project by submitting issues or pull requests.

## License

This project is created for educational purposes and personal use.

---

**Expected Output**: Matches the reference video at https://ninjasfiles.s3.amazonaws.com/0000000000003618.gif

Built following the tutorial concepts from: youtube.com/watch?v=i51oAF7ibmo&feature=youtu.be
