import brandImage from '../assets/images/brand/brand-still-life.jpg'
import flowerImage from '../assets/images/flower/flower-practice.jpg'
import { PageShell } from '../components/PageShell'
import { Reveal } from '../components/Reveal'

const sections = [
  {
    eyebrow: 'Seeing, Feeling, Creating',
    title: '先看見，再感受，然後做出自己的選擇。',
    paragraphs: [
      'LANCÉ Living 關心的，不只是「美」。我們更在意一個人怎麼觀看、怎麼感受，又怎麼把那些感受慢慢變成自己的選擇。',
      '畫畫會讓人注意顏色和痕跡。花會讓人重新看見線條、空間與留白。旅行把原本習以為常的感官重新打開。穿搭讓喜歡變成每天都要面對的選擇。而一個人住的空間，往往比自己想像中更誠實。',
      '這些事情看起來彼此不同，其實都在練習同一件事：更清楚地知道，什麼會讓自己停下來，什麼想留下，什麼只是別人覺得很好。',
      '我們不認為品味是懂得最多，也不覺得創作一定要成為專業。它們更像一種長期的練習。你看得越仔細，就越能分辨自己真正喜歡什麼；做過越多選擇，也越不需要每一次都先問別人的答案。',
    ],
  },
  {
    eyebrow: 'Living with your own choices',
    title: '獨立，不是什麼都靠自己。',
    paragraphs: [
      '一個人可以有能力照顧自己，也可以接受別人的照顧。可以很愛一個人，同時保留自己的朋友、時間、興趣、創作和夢想。',
      '你不需要靠永遠撐住來證明自己很強。有時候，知道自己累了、願意休息，是一種力量；發現一件事情已經不適合自己，決定離開，也是一種力量。',
      '我們比較在意的是，你有沒有選擇的空間。你知道自己為什麼留下，也知道自己為什麼不要。你可以和別人一起生活，但不是因為沒有其他選擇。你可以接受愛，也不因此把自己縮小。',
      '這種獨立不太需要被看見。它只是讓你在很多重要時刻，知道自己仍然可以說：「這是我要的。」',
    ],
  },
  {
    eyebrow: 'Why LANCÉ Living exists',
    title: '不是提供另一套理想人生。',
    paragraphs: [
      '這裡不會告訴你哪一種生活比較有品味，也不想再提供一套新的理想人生模板。我們比較想一起看一些平常很容易被跳過的問題。',
      '你是真的喜歡這個，還是只是看久了？有沒有一件很想做的事，總是排在最後？你現在擁有的東西裡，哪些是真的和你有關？如果沒有人會知道，你還會做出一樣的選擇嗎？',
      'LANCÉ Living 透過花、藝術、氣味、空間、旅行與日常觀察，去碰這些問題。有些答案可能很小：換掉一盞自己一直不喜歡的燈、重新開始畫畫、買一束沒有任何用途只是自己喜歡的花，或者第一次承認，一件大家都說很好看的東西，你就是不喜歡。',
      '生活不一定因為這些事情立刻改變。但一個人和自己生活的關係，可能會。',
    ],
  },
  {
    eyebrow: 'Still Becoming',
    title: '一份持續進行的生活紀錄。',
    paragraphs: [
      'LANCÉ Living 不是一個站在終點告訴別人該怎麼生活的品牌。主理人也還在學。',
      '學著在照顧別人的同時，不再總是把自己放到最後；學著讓創作、旅行和那些未必有產值的喜歡，在生活裡真正有位置；也學著接受，人不會一次就知道自己想成為什麼樣子。',
      '所以這裡不太像一個完美生活的展示櫥窗。它更像是一份持續進行的生活紀錄。有些關於觀看，有些關於感受，有些關於創作、關係和選擇。也記錄一個人怎麼在很多不起眼的小決定裡，慢慢把生活帶回自己身上。',
    ],
  },
]

export function About() {
  return (
    <PageShell>
      <section className="page-hero about-hero">
        <div className="page-hero-copy">
          <p className="eyebrow">About LANCÉ Living</p>
          <h1>A life that feels<br />like your own.</h1>
          <p>LANCÉ Living 從一個很簡單的問題開始：如果生活不只是把該做的事情完成，我真正想怎麼過？</p>
        </div>
        <div className="page-hero-image"><img src={brandImage} alt="自然光中的書本、枝葉與生活物件" /></div>
      </section>

      <section className="about-origin section-pad">
        <Reveal className="about-origin-title">
          <p className="eyebrow">A life returned to oneself</p>
          <h2>不是突然換了一種人生，而是開始把自己放回原本的生活裡。</h2>
        </Reveal>
        <Reveal className="about-origin-body">
          <p>主理人不是一開始就很清楚答案的人。</p>
          <p>有很長一段時間，她和很多人一樣，把工作、責任、家人和現實放在前面。該處理的事情先處理，該承擔的事情先承擔。畫畫、旅行、花、藝術、穿搭、創作，這些真正喜歡的東西，總覺得可以晚一點再回來。</p>
          <p>等忙完。等穩定一點。等生活終於有空。但「之後」很容易一直往後延。</p>
          <p>後來，她開始做一些很小的改變。重新畫畫，重新旅行，重新接近花與藝術，也重新注意自己喜歡什麼樣的空間、顏色、衣服和生活節奏。</p>
          <p>她慢慢發現，很多事情不需要等一切都準備好才開始。有時候，正是因為重新做了一件喜歡的事，生活才開始變得比較像自己。</p>
        </Reveal>
      </section>

      <div className="about-divider-image"><img src={flowerImage} alt="自然光中的花藝與留白" loading="lazy" /></div>

      <section className="about-sections section-pad">
        {sections.map((section, index) => (
          <Reveal className="about-section" key={section.eyebrow} delay={index * 0.04}>
            <p className="about-section-number">0{index + 1}</p>
            <div>
              <p className="eyebrow">{section.eyebrow}</p>
              <h2>{section.title}</h2>
            </div>
            <div className="about-section-body">
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Reveal>
        ))}
      </section>

      <section className="about-closing">
        <Reveal>
          <p className="eyebrow">LANCÉ Living</p>
          <h2>Practice seeing,<br />feeling & creating.</h2>
          <p>不是把生活變成某一種理想。<br />只是讓它一天比一天，更像你自己。</p>
        </Reveal>
      </section>
    </PageShell>
  )
}
