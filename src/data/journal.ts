import artPractice from '../assets/images/art/art-practice.jpg'
import brandStillLife from '../assets/images/brand/brand-still-life.jpg'
import experienceTable from '../assets/images/experience/experience-table.jpg'
import flowerPractice from '../assets/images/flower/flower-practice.jpg'
import ritualJournal from '../assets/images/journal/ritual-journal.jpg'
import scentJournal from '../assets/images/scent/scent-journal.jpg'
import scentPractice from '../assets/images/scent/scent-practice.jpg'
import rawEssays from './journal-essays.txt?raw'

export type JournalArticle = {
  slug: string
  number: string
  title: string
  subtitle: string
  category: string
  image: string
  alt: string
  paragraphs: string[]
}

const definitions = [
  ['seeing-and-choosing', 'The Difference Between Seeing and Choosing', '看得懂美，和知道自己要什麼，是兩件事', 'Choosing', '朋友傳來兩張椅子的照片', brandStillLife, '自然光中的桌面、書本與枝葉'],
  ['saved-images', 'What Your Saved Images Are Trying to Tell You', '收藏很多靈感之後，開始看見自己的重複', 'Attention', '現在幾乎不缺靈感。', flowerPractice, '留白空間中的花藝構成'],
  ['personal-home', "When Beautiful Things Don’t Make a Personal Home", '一個空間真正像你，不只因為裡面的東西好看', 'Space', '有些空間拍照很好看', experienceTable, '有書、陶器與創作材料的生活桌面'],
  ['a-life-of-your-own', 'A Life That Feels Like Your Own', '當生活一切都很好，卻還是少了一點自己的感覺', 'Living', '有些生活沒有明顯問題。', scentJournal, '光影中的蠟燭與日常物件'],
  ['trust-your-taste', 'Learning to Trust Your Own Taste', '品味不是選對，而是慢慢知道什麼適合自己', 'Choosing', '「我沒有品味，你幫我選。」', ritualJournal, '香氣、木頭與自然物件構成的靜物'],
  ['good-taste-looks-the-same', 'When Good Taste Starts to Look the Same', '當我們越想讓生活有質感，越容易活進同一張參考圖', 'Taste', '想讓生活變好看時', brandStillLife, '帶有自然光與書本的安靜室內'],
  ['who-are-you-choosing-for', 'Who Are You Choosing For?', '如果沒有人會看到，你還會做出一樣的選擇嗎？', 'Choosing', '有一個問題，我覺得偶爾拿來問自己很有意思：', scentPractice, '一盞蠟燭與香氣物件'],
  ['after-the-trend', 'What Remains After the Trend Is Gone', '當流行退去之後，留下來的才更接近你的喜歡', 'Taste', '有些東西第一次看到時', artPractice, '帶有材質與金箔的抽象畫創作'],
  ['no-style-label', "A Life Doesn’t Need a Style Label", '真正有個性的生活，往往沒有那麼整齊', 'Living', '我很喜歡一種很難分類的家。', experienceTable, '有生活痕跡的木桌與創作物件'],
  ['style-left-behind', 'Style Is Something You Leave Behind', '不需要先找到自己的風格，才能開始生活', 'Becoming', '「等我先找到自己的風格。」', flowerPractice, '枝條、留白與自然光構成的空間'],
] as const

const markerIndexes = definitions.map(([, , , , marker]) => rawEssays.indexOf(marker))

export const journalArticles: JournalArticle[] = definitions.map((definition, index) => {
  const [slug, title, subtitle, category, , image, alt] = definition
  const start = markerIndexes[index]
  const end = markerIndexes[index + 1] ?? rawEssays.length

  return {
    slug,
    number: String(index + 1).padStart(2, '0'),
    title,
    subtitle,
    category,
    image,
    alt,
    paragraphs: rawEssays.slice(start, end).trim().split(/\n+/).map((paragraph) => paragraph.trim()).filter(Boolean),
  }
})

export const journalCategories = ['All', ...new Set(journalArticles.map(({ category }) => category))]
