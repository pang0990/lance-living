import artPractice from '../assets/images/art/art-practice.jpg'
import flowerPractice from '../assets/images/flower/flower-practice.jpg'
import ritualJournal from '../assets/images/journal/ritual-journal.jpg'
import scentPractice from '../assets/images/scent/scent-practice.jpg'
import scentJournal from '../assets/images/scent/scent-journal.jpg'

export const practices = [
  {
    eyebrow: 'SEE',
    title: 'Flower Practice',
    text: 'Learning to see beauty in nature, space and the quiet relationship between them.',
    image: flowerPractice,
    alt: 'Branches and a white flower arranged in a ceramic vessel',
  },
  {
    eyebrow: 'FEEL',
    title: 'Scent Practice',
    text: 'Connecting memory and emotion through scent, shadow and everyday ritual.',
    image: scentPractice,
    alt: 'A candle and fragrance bottle in warm natural light',
  },
  {
    eyebrow: 'CREATE',
    title: 'Art Practice',
    text: 'Expressing who we are through material, gesture and creative choice.',
    image: artPractice,
    alt: 'An artist applying textured paint to a canvas',
  },
]

export const journalNotes = [
  {
    category: 'Flowers',
    title: 'Learning to see nature differently',
    status: 'Editorial note · Coming soon',
    image: flowerPractice,
    alt: 'A floral arrangement in a quiet interior',
  },
  {
    category: 'Scent',
    title: 'The memory held by a room',
    status: 'Editorial note · Coming soon',
    image: scentJournal,
    alt: 'A candle, ceramic cup and glass bottle',
  },
  {
    category: 'Living',
    title: 'Small rituals, personal language',
    status: 'Editorial note · Coming soon',
    image: ritualJournal,
    alt: 'A candle and natural objects arranged on a table',
  },
]

export const journalCategories = ['Living', 'Flowers', 'Scent', 'Art', 'Behind LANCÉ']
