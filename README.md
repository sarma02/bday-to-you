# A Little World Made For You

An interactive, cinematic, story-driven 3D birthday and moonlit proposal web experience built with **React**, **Vite**, **Three.js**, **React Three Fiber**, **@react-three/drei**, **GSAP**, and **Tailwind CSS**.

## Personalising Your Story

All personal details, placeholders, and editable letters live in two central files so you never have to touch the 3D scene code:

1. **`src/data/personalization.js`**
   - `herName`, `herNickname`, `yourName`
   - `birthdayDate` (`December 23`)
   - `firstMessageThread` — Chapter 3 animated smartphone conversation
   - `confession` — Chapter 4 confession card text
   - `birthday` — Chapter 9 birthday message & full birthday letter
   - `proposal` — Chapter 11 moonlit proposal letter, question, and response messages

2. **`src/data/memories.js`**
   - Add your photographs to `public/memories/` (e.g., `public/memories/photo1.jpg`) and set each item's `image` field to `'/memories/photo1.jpg'`.
   - Edit each memory's `title`, `date`, and `caption`.

## Audio

Sound effects **only** (no background music or auto-playing songs). Generated procedurally with the Web Audio API and unlocked only after the user enables the sound toggle.

## Running Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```
