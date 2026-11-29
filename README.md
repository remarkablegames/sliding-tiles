<p align="center">
  <img src="public/logo192.png" alt="Sliding Tiles">
</p>

# Sliding Tiles

[![release](https://img.shields.io/github/v/release/remarkablegames/sliding-tiles)](https://github.com/remarkablegames/sliding-tiles/releases)
[![build](https://github.com/remarkablegames/sliding-tiles/actions/workflows/build.yml/badge.svg)](https://github.com/remarkablegames/sliding-tiles/actions/workflows/build.yml)

🧩 Slide the tiles and solve the photo puzzle. Pick a board size, race the clock, and aim for the fewest moves.

Play in your browser:

- [Wavedash](https://wavedash.com/games/sliding-tiles)
- [itch.io](https://remarkablegames.itch.io/sliding-tiles)
- [remarkablegames](https://remarkablegames.org/sliding-tiles/)

Or download for desktop:

- [Windows](https://github.com/remarkablegames/sliding-tiles/releases/latest/download/windows.zip)
- [macOS](https://github.com/remarkablegames/sliding-tiles/releases/latest/download/macos.zip)
- [Linux](https://github.com/remarkablegames/sliding-tiles/releases/latest/download/linux.zip)

Read the [blog post](https://remarkablegames.org/posts/sliding-tiles/).

## How to Play

- Choose a 3×3, 4×4, or 5×5 board
- Tap or click a tile beside the gap, or use arrow keys / WASD to slide tiles
- Press **Hint** (or `H`) to peek at the finished photo
- Solve the photo in the fastest time and with the fewest moves

## Features

- 🧩 Three board sizes: 3×3, 4×4, and 5×5
- 🎯 Slide tiles by tapping, clicking, or using arrow keys / WASD
- 💡 Hint button (press `H`) to peek at the finished photo
- ⏱️ Timer and move counter for every run
- 🏆 Best time and moves per board size are saved in your browser
- 🖼️ New random photo puzzle each game (from Lorem Picsum)
- 🌓 Dark and light mode (defaults to your system preference)
- 🔊 Sound effects with mute button
- 💾 Fallback puzzle when offline or image fails to load

## Credits

- Photos from [Lorem Picsum](https://picsum.photos/)
- Sound effects from [websfx](https://github.com/remarkablemark/websfx)

## Prerequisites

[nvm](https://github.com/nvm-sh/nvm#installing-and-updating):

```sh
brew install nvm
```

## Install

Clone the repository:

```sh
git clone https://github.com/remarkablegames/sliding-tiles.git
cd sliding-tiles
```

Install the dependencies:

```sh
npm install
```

## Environment Variables

Update the environment variables:

```sh
cp .env .env.local
```

Update the **Secrets** in the repository **Settings**.

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the game in the development mode.

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

The page will reload if you make edits.

You will also see any errors in the console.

### `npm run build`

Builds the game for production to the `dist` folder.

It correctly bundles in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.

Your game is ready to be deployed!

### `npm run bundle`

Builds the game and compresses the contents into a ZIP archive in the `dist` folder.

Your game can be uploaded to your server, [itch.io](https://itch.io/), etc.

## Testing

Append `?win` to the URL to show the win overlay:

```
http://localhost:5173/?win
```

## License

[MIT](LICENSE)
