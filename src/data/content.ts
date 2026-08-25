import artProcess from '../assets/images/art/art-process.jpg'
import flowerPractice from '../assets/images/flower/flower-practice.jpg'
import scentPractice from '../assets/images/scent/scent-practice.jpg'

export type Experience = {
  slug: string
  number: string
  label: string
  title: string
  medium: string
  theme: string
  lead: string
  image: string
  alt: string
  storyTitle: string
  story: string[]
  takeaway: string
  activity: {
    title: string
    type: string
    line: string
    description: string
  }
}

export const experiences: Experience[] = [
  {
    slug: 'flowers-space',
    number: '01',
    label: 'SOGETSU IKEBANA',
    title: 'Flowers & Space',
    medium: 'Sogetsu Ikebana',
    theme: 'Line · Space · Seeing',
    lead: '從草月流花藝開始，練習觀看線條、空間與留白。',
    image: flowerPractice,
    alt: '自然光中以枝條與白花構成的花藝作品',
    storyTitle: 'What arranging flowers taught me about leaving room.',
    story: [
      '從草月流花藝開始，我慢慢理解，一件作品不需要把所有地方填滿。枝條往哪裡走、花和花之間留下多少距離，甚至一塊沒有放任何東西的空間，都可以是構成的一部分。',
      '剛開始插花時，我很容易覺得哪裡空，就應該再補一點。多一朵花、多一根枝條，好像作品才會完整。真正開始調整之後，卻常常是拿掉東西的那一刻，畫面才突然變得清楚。',
      '少了一根枝條，原本被遮住的線條出現了。花和花之間有了距離，光也可以進來。那些原本被當成「空著」的地方，開始成為作品的一部分。',
      '慢慢地，我也開始在生活裡注意到同一件事。一個沒有安排的週末，很快就想找事情填滿；牆面空著，會覺得是不是少了什麼；聊天突然安靜幾秒，也有人會下意識趕快找新的話題。',
      '我們好像不太習慣空白。但花藝讓我第一次很具體地看見，空並不等於什麼都沒有。',
      '有時候正是因為少了一點，線條才看得清楚；因為沒有全部填滿，視線才知道該停在哪裡。',
      '後來我不只在插花時練習拿掉。也開始比較願意讓一些時間沒有安排，讓房間有沒有被使用的角落，甚至讓一段沉默就只是沉默。',
      '不是所有空白都需要被解決。',
    ],
    takeaway: 'Not every empty space needs to be filled.',
    activity: {
      title: 'The Space Between Flowers',
      type: 'Japanese Sogetsu Ikebana Experience',
      line: 'A practice of line, space & seeing.',
      description: '透過草月流，練習觀看空間。從枝條的方向、花材的距離與留白開始，完成一件屬於自己的花藝構成。',
    },
  },
  {
    slug: 'gold-gesture',
    number: '02',
    label: 'ABSTRACT PAINTING',
    title: 'Gold & Gesture',
    medium: 'Gold Leaf Abstract Painting',
    theme: 'Colour · Texture · Intuition',
    lead: '從顏色、畫刀與金箔留下的痕跡，練習回應而不是控制。',
    image: artProcess,
    alt: '創作者以畫刀和金箔製作抽象畫',
    storyTitle: 'What painting taught me about letting go of control.',
    story: [
      '畫金箔抽象畫時，很難把每一個結果都預先安排好。',
      '顏料會留下意料之外的痕跡，畫刀改變表面，金箔也不會每一次都落在原本想像的位置。',
      '一開始很容易想把偏離預期的地方修回來，讓畫面重新接近腦中原本的完成品。但創作進行得越久，越會發現有些最有意思的部分，正是那些沒有被預先設計的痕跡。',
      '畫面有一段時間很混亂，並不代表它最後也會停在那裡。顏色可以再疊一層，比例可以重新調整，做到一半改變想法，也不需要把前面的時間當成浪費。',
      '慢慢地，我開始不再追著「正確答案」做，而是回應眼前已經發生的東西。先看見，再決定下一步。',
      '有時候，開始並不需要知道作品最後會去哪裡。只要先讓第一個痕跡出現。',
    ],
    takeaway: 'Not everything meaningful can be planned in advance.',
    activity: {
      title: 'Traces of Gold',
      type: 'Gold Leaf Abstract Painting Experience',
      line: 'A practice of colour, texture & intuition.',
      description: '透過顏料、畫刀、材質與金箔，在回應畫面的過程中，親自完成一幅抽象作品。',
    },
  },
  {
    slug: 'scent-ritual',
    number: '03',
    label: 'SCENTED CANDLE',
    title: 'Scent & Ritual',
    medium: 'Scented Candle',
    theme: 'Scent · Atmosphere · Memory',
    lead: '從選擇香氣到製作一件物件，為日常留下一個屬於自己的儀式。',
    image: scentPractice,
    alt: '自然光中的香氛蠟燭與玻璃香水瓶',
    storyTitle: 'How scent can change the way a moment feels.',
    story: [
      '香氣很少需要被特別注意，卻會改變我們對一個空間的感覺。',
      '點上一盞蠟燭之後，房間沒有真的改變，但一個原本普通的晚上，可能突然變得安靜一點。開始接觸香氣後，我也越來越注意，生活裡其實有很多感受是透過氣味被記住的。',
      '有時候只是經過一個很普通的地方，聞到木頭、剛洗好的衣服、下過雨之後的空氣，或某一種很久沒有遇到的香水。還來不及想清楚，某個人、某間房間，甚至某段已經很少想起來的時間，就突然一起回來了。',
      '氣味很奇怪。照片通常讓我們先看見，再開始回想；文字也需要先讀懂。但味道常常沒有這個順序。',
      '它先讓身體產生一種熟悉感，過幾秒之後，我們才慢慢知道自己想起了什麼。',
      '一個空間甚至完全沒有改變，只是點了一個不同的香氣，人的感受就可能變了。有些味道讓房間安靜一點，有些讓人覺得乾淨，有些會把一個很普通的晚上，和某一段記憶連在一起。',
      '我們平常很容易用「看起來怎麼樣」理解生活。但其實一個地方留給人的印象，從來不只有視覺。溫度、聲音、材質、氣味，都在一起決定我們對一個地方的記憶。',
      '而氣味尤其安靜。它不太要求注意力，卻可能在多年以後，用幾秒鐘把一整段生活帶回來。',
    ],
    takeaway: 'Some parts of our lives are remembered through feeling before words.',
    activity: {
      title: 'A Scent of Your Own',
      type: 'Scented Candle Experience',
      line: 'A practice of scent, atmosphere & memory.',
      description: '選擇香氣、製作一件可以帶回生活的物件，讓氣味成為日常裡一個安靜的小小儀式。',
    },
  },
]

export const practices = experiences.map((experience) => ({
  eyebrow: experience.label,
  title: experience.title,
  text: experience.lead,
  image: experience.image,
  alt: experience.alt,
  slug: experience.slug,
  theme: experience.theme,
}))

export const instagramUrl = 'https://www.instagram.com/lance.living'
