import { useState } from 'react'
import Head from 'next/head'

export default function Home() {
  const [generatedTitles, setGeneratedTitles] = useState([])
  const [isGenerating, setIsGenerating] = useState(false)
  const [category, setCategory] = useState('all')
  const [copiedIndex, setCopiedIndex] = useState(null)

  const titleTemplates = {
    mystery: [
      "Jis Gaon Mein Raat Ko Koi Nahi Jaata 😱 | Bhoot Ya Raaz?",
      "Raja Ki Beti Ek Din Gayab Ho Gayi 🔍 | Kya Aap Jaante Ho Kyun?",
      "Yeh Jungle Mein Kya Chhupa Hai? 🌳 | Puri Kahani Sunke Shocking Lagega",
      "Poorane Haveli Ka Raaz 🏚️ | Saari Duniya Ko Pata Chalna Chahiye",
      "Jis Kuyen Se Koi Vapas Nahi Aaya 💧 | Asli Sach Samne Aaya",
      "Chandni Raat Mein Kya Hota Hai? 🌙 | Ye Kahani Bhula Nahi Paoge",
      "Ghar Ka Sabse Bada Raaz 🏡 | Bacchon Ko Nahi Bataaya Gaya",
      "Jis Din Suraj Nahi Nikla ☀️ | Phir Kya Hua Dekho",
      "Wo Darwaza Jo Kabhi Khula Nahi 🚪 | Aakhir Kyon?",
      "Raat Ko 12 Baje Kya Hota Hai? ⏰ | Pura Gaon Dar Gaya"
    ],
    moral: [
      "Gareebon Ko Roti Dena Padha Mehenga 🍞 | Life Changing Kahaani",
      "Ek Jhooth Se Badal Gayi Zindagi 😢 | Sabko Seekhna Chahiye",
      "Kismat Badalne Wala Din 🌟 | Aise Bane Ameer Se Aur Ameer",
      "Jis Ladke Ne Kiya Imandari Ka Kaam 💎 | Result Shocking",
      "Ma Ki Dua Ka Asar 🙏 | Ye Dekh Ke Aankhein Nam Ho Jayengi",
      "Choti Si Neki Badli Taqdeer 💝 | Emotional Story",
      "Gurur Ka Parinaam 👑 | Raja Ka Ant Dekhiye",
      "Sach Bolne Ki Taqat ✨ | Aisa Karishma Dekha Nahi Hoga",
      "Mehnat Ka Phal Meetha 🍯 | Inspiring Kahani",
      "Ek Galti Ki Saza ⚖️ | Life Lesson Sabke Liye"
    ],
    adventure: [
      "Khazane Ki Khoj 💰 | Teen Bacchon Ka Daring Mission",
      "Pahadon Mein Kho Gaya Rasta 🏔️ | Phir Mila Kya?",
      "Samundar Ke Neeche Ka Sheher 🌊 | Anokha Safar",
      "Jaduyi Carpet Pe Safar ✈️ | Kahan Pahunche Ye Log",
      "Zameen Ke Neeche Ki Duniya 🕳️ | Dangerous Journey",
      "Time Travel Kar Gaye Bachche ⏳ | Past Mein Kya Dekha",
      "Alien Se Hui Dosti 👽 | Incredible Story",
      "Desert Mein Mila Jaduyi Oasis 🏜️ | Har Wish Puri Hui",
      "Gufa Mein Chhupa Tha Yeh 💎 | Adventure Of Lifetime",
      "Akele Jungle Mein 3 Din 🌲 | Survival Story"
    ],
    magical: [
      "Jadu Ki Shaktiyan Mil Gayi 🪄 | Phir Kya Kiya Dekho",
      "Paari Ne Diye Teen Vardan 🧚 | Sab Badal Gaya",
      "Jaduyi Diya Mila 🪔 | Har Wish Puri Ya Musibat?",
      "Devta Ka Ashirwad 🙏 | Miraculous Transformation",
      "Shapit Bangle 💍 | Shraap Ya Vardaan?",
      "Talking Animals Ka Gaon 🦜 | Magical World Discovery",
      "Invisible Ho Gaya Bachcha 👻 | Phir Kya-Kya Kiya",
      "Time Freeze Kar Diya ⏸️ | Amazing Powers",
      "Shape Changing Amulet 🔮 | Har Avatar Dangerous",
      "Jaduyi Kitab Ka Raaz 📖 | Har Page Pe Naya Jaadu"
    ],
    family: [
      "Bade Papa Ki Wo Baat 👴 | Pura Parivaar Ro Pada",
      "Ghar Wapsi Ka Tyohaar 🏠 | Emotional Reunion",
      "Bhai-Behan Ki Anokhi Dosti 👫 | Dil Chu Jaayega",
      "Dadi Maa Ki Seekh 👵 | Generational Wisdom",
      "Joint Family Ka Mazza 🏡 | Aise Hota Hai Pyaar",
      "Chote Bhaiya Ki Zimmedari 👦 | Proud Moment",
      "Papa Ki Chhoti Si Khushi 👨 | Bahut Kuch Sikhata Hai",
      "Maa Ke Haath Ka Khana 🍲 | Ghar Ki Yaad Dilata",
      "Bado Ka Samman 🙏 | Sanskaar Ki Kahani",
      "Parivar Ke Liye Sab Kuch 💪 | Sacrifice Story"
    ],
    suspense: [
      "Kaun Hai Asli Chor? 🕵️ | Last Tak Pata Nahi Chalega",
      "Gayab Hote Bachche 😱 | Mystery Solved At End",
      "Har Raat Aawaz Aati Hai 👂 | Kya Hai Sach?",
      "Kisi Ko Bharosa Nahi Kar Sakte 🤐 | Shocking Climax",
      "Ek Cheez Badal Rahi Hai 🔄 | Koi Nahi Dekh Paa Raha",
      "Secret Message 📨 | Decode Karne Pe Pata Chala",
      "Sab Kuch Plan Tha 🎭 | Mind-Blowing Twist",
      "Wo Banda Kon Tha? 👤 | Investigation Kamaal Ki",
      "Footprints Ka Raaz 👣 | Thrilling Discovery",
      "Evidence Gayab 🔍 | Perfect Crime Ya Nahi?"
    ]
  }

  const generateTitles = () => {
    setIsGenerating(true)
    setCopiedIndex(null)

    setTimeout(() => {
      let selectedTemplates = []

      if (category === 'all') {
        const allTemplates = Object.values(titleTemplates).flat()
        selectedTemplates = allTemplates.sort(() => Math.random() - 0.5).slice(0, 8)
      } else {
        selectedTemplates = [...titleTemplates[category]]
          .sort(() => Math.random() - 0.5)
          .slice(0, 8)
      }

      setGeneratedTitles(selectedTemplates)
      setIsGenerating(false)
    }, 800)
  }

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 2000)
  }

  return (
    <>
      <Head>
        <title>Hinglish YouTube Title Generator - Viral Titles for Indian Audience</title>
        <meta name="description" content="Generate viral Hinglish YouTube titles for fairy tale and story channels targeting Indian audiences across all age groups" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎬</text></svg>" />
      </Head>

      <div className="container">
        <header className="header">
          <h1 className="title">🎬 Hinglish Title Generator</h1>
          <p className="subtitle">Viral YouTube Titles for Indian Story Channels</p>
        </header>

        <div className="main-content">
          <div className="control-panel">
            <div className="category-selector">
              <label className="label">Select Category:</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="select"
              >
                <option value="all">🎯 All Categories (Mixed)</option>
                <option value="mystery">🔍 Mystery & Suspense</option>
                <option value="moral">💡 Moral Stories</option>
                <option value="adventure">🗺️ Adventure</option>
                <option value="magical">✨ Magical Fantasy</option>
                <option value="family">❤️ Family & Emotions</option>
                <option value="suspense">🕵️ Thriller Suspense</option>
              </select>
            </div>

            <button
              onClick={generateTitles}
              disabled={isGenerating}
              className="generate-btn"
            >
              {isGenerating ? '⏳ Generating...' : '🎲 Generate Viral Titles'}
            </button>
          </div>

          {generatedTitles.length > 0 && (
            <div className="titles-grid">
              {generatedTitles.map((title, index) => (
                <div key={index} className="title-card">
                  <div className="title-text">{title}</div>
                  <button
                    onClick={() => copyToClipboard(title, index)}
                    className="copy-btn"
                  >
                    {copiedIndex === index ? '✅ Copied!' : '📋 Copy'}
                  </button>
                </div>
              ))}
            </div>
          )}

          {generatedTitles.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">🎯</div>
              <h3>Generate Your Perfect Title</h3>
              <p>Select a category and click generate to get viral Hinglish titles for your YouTube videos</p>
            </div>
          )}
        </div>

        <div className="features">
          <h3 className="features-title">✨ Why These Titles Work</h3>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🇮🇳</div>
              <h4>Indian Context</h4>
              <p>Culturally relevant themes that resonate with Indian audiences</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👨‍👩‍👧‍👦</div>
              <h4>All Ages Appeal</h4>
              <p>Balanced content for kids, teens, and adults simultaneously</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔥</div>
              <h4>High CTR Design</h4>
              <p>Curiosity gaps and urgency hooks that drive clicks</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h4>Pure Hinglish</h4>
              <p>Hindi words in English script for maximum reach</p>
            </div>
          </div>
        </div>

        <footer className="footer">
          <p>Made for Indian YouTube Creators 🎥 | Generate unlimited viral titles</p>
        </footer>
      </div>
    </>
  )
}
