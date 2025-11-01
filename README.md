🎤 AvatarVoice – Yapay Zekâ Destekli Sesli Avatar Uygulaması

AvatarVoice, kullanıcı ile doğal konuşma yapabilen, gerçek zamanlı ses üretimi ve konuşma animasyonu kullanan bir mobil uygulamadır.
Bu proje React Native & Expo ile geliştirilmiş olup, OpenAI API kullanmaktadır.

🚀 Özellikler

✅ Metni sese çevirme (TTS – Text To Speech)
✅ Mikrofon ile kullanıcıdan ses alma
✅ Gerçek zamanlı konuşma analizi
✅ AI tabanlı cevap üretme
✅ Avatarın konuşma animasyonu (idle & konuşma modları)
✅ Modern ve sade arayüz

🛠️ Kullanılan Teknolojiler
Teknoloji	Açıklama
React Native (Expo)	Mobil uygulama geliştirme
OpenAI API	Yapay zekâ ve ses üretimi
expo-av	Ses oynatma
expo-speech / Web Speech API	Sesli iletişim
Lottie / Idle-Konusma Animasyonu	Avatar animasyonu
📂 Proje Yapısı
/expo-app
 ├── assets/        # Avatar videoları, animasyonlar, ikonlar
 ├── components/    # UI bileşenleri
 ├── screens/       # Ekranlar
 ├── hooks/         # API ve ses yöneticileri
 ├── App.js         # Giriş dosyası
 └── package.json

⚙️ Kurulum
1️⃣ Repoyu Klonla
git clone https://github.com/EminUstun/AvatarVoice.git
cd AvatarVoice

2️⃣ Bağımlılıkları Kur
npm install

3️⃣ OpenAI API Key Ekle

Proje dizinine .env dosyası ekleyin:

OPENAI_API_KEY=YOUR_API_KEY

4️⃣ Çalıştır
npx expo start

📸 Ekran Görüntüsü (İstersen ekleriz)

Buraya uygulama ekran görüntülerini ekleyebilirsin.

🎯 Geliştirilecek Özellikler

🎬 Daha gerçekçi yüz animasyonu

🧠 Hafızalı diyalog sistemi

🌐 Çoklu dil desteği

📁 Konuşma geçmişi kaydetme

🤝 Katkıda Bulunma

Katkıda bulunmak için:

fork > branch > commit > pull request

📜 Lisans

Bu proje kişisel eğitim amaçlı hazırlanmıştır.
