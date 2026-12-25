// Names, words and photos yahan se change karo
export const name = 'Rucha'

export const message = 'Some people make ordinary moments a little more special just by being themselves. Keep smiling, keep shining, and never lose that beautiful spark. May this year bring you endless happiness, beautiful memories, new adventures, and everything your heart wishes for. You deserve the best. ✨'

// Badi photo: apni photo daalo toh '.svg' ko '.jpeg' kar dena
export const together = { src: '/photos/together.svg', alt: 'A favourite memory' }

export const photos = [1, 2, 3, 4].map((n) => ({
  src: `/photos/memory-${n}.jpeg`,
  alt: `Happy memory ${n}`,
}))

export const wishes = [
  'May your days be full of little things that make you laugh out loud.',
  'May every dream you are quietly holding find its way to you.',
  'May you always have good people, good food and good news close by.',
]