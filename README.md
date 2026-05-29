# Akıllı Kampüs — Duyuru ve Bildirim Sistemi (Mobil)

React Native + Expo + TypeScript ile geliştirilmiş, katmanlı mimari ve tasarım desenleri (Observer, Factory, Singleton) üzerine kurulu kampüs duyuru ve bildirim yönetim uygulaması.

---

## Proje Amacı

Akıllı Kampüs Duyuru ve Bildirim Sistemi; öğrenci ve öğretmen kullanıcılarının kampüs duyurularını yönetmesini, duyuru yayınlamasını ve tercih ettikleri kanaldan (SMS, e-posta, mobil bildirim) bilgilendirilmesini simüle eder.

Uygulama; **Observer**, **Factory** ve **Singleton** desenlerini gerçek dosya yapısı içinde kullanarak ödev ve akademik senaryolar için çalışan, kalıcı veri destekli bir mobil referans implementasyon sunar.

---

## Kullanılan Teknolojiler

| Teknoloji | Kullanım |
|-----------|----------|
| [React Native](https://reactnative.dev/) | Mobil arayüz |
| [Expo SDK 55](https://docs.expo.dev/) | Geliştirme ve derleme altyapısı |
| [TypeScript](https://www.typescriptlang.org/) | Tip güvenli kod |
| [React Navigation](https://reactnavigation.org/) | Alt sekme (Bottom Tabs) navigasyonu |
| [@react-native-async-storage/async-storage](https://github.com/react-native-async-storage/async-storage) | Kullanıcı ve duyuru kalıcı depolama |
| [@expo/vector-icons](https://docs.expo.dev/guides/icons/) | Ionicons tabanlı arayüz ikonları |
| `react-native-safe-area-context` | Güvenli alan (notch / home indicator) desteği |

---

## Tasarım Desenleri

### Observer Pattern

Duyuru yayınlandığında kayıtlı kullanıcılar otomatik bilgilendirilir.

| Dosya | Rol |
|-------|-----|
| `src/domain/interfaces/IObserver.ts` | Gözlemci sözleşmesi (`update`) |
| `src/domain/interfaces/ISubject.ts` | Konu sözleşmesi (`attach`, `detach`, `notify`) |
| `src/domain/observers/AnnouncementPublisher.ts` | Duyuru konusu; `notify()` ile tüm gözlemcilere iletim |
| `src/domain/observers/CampusUserObserver.ts` | Dinamik kullanıcı gözlemcisi |
| `src/domain/observers/StudentObserver.ts` | Öğrenci demo gözlemcisi |
| `src/domain/observers/TeacherObserver.ts` | Öğretmen demo gözlemcisi |
| `src/domain/observers/BaseSubject.ts` | Ortak konu taban sınıfı |

**Akış:** `AnnouncementService.publishAnnouncement()` → `AnnouncementPublisher.notify()` → her `CampusUserObserver.update()` çalışır.

---

### Factory Pattern

Nesne oluşturma merkezi fabrikalarda toplanır; istemci kodu somut sınıflara doğrudan bağımlı kalmaz.

| Fabrika | Ürettiği nesneler |
|---------|-------------------|
| `src/domain/factories/AnnouncementFactory.ts` | `ExamAnnouncement`, `EventAnnouncement` (`exam` / `event`) |
| `src/domain/factories/NotificationFactory.ts` | `EmailNotification`, `SMSNotification`, `PushNotification` |
| `src/domain/factories/RoleFactory.ts` | Rol ve bildirim tipi etiketleri |

**Örnek:**

```typescript
const announcement = AnnouncementFactory.createAnnouncement('exam');
const notification = NotificationFactory.createNotification('sms');
```

---

### Singleton Pattern

Sistemde tek bir bildirim merkezi örneği bulunur.

| Dosya | Açıklama |
|-------|----------|
| `src/infrastructure/singleton/NotificationCenter.ts` | `private static instance` + `getInstance()` |
| `src/infrastructure/singleton/getSingleton.ts` | Genel amaçlı singleton yardımcı fonksiyon |

`NotificationService`, bildirim gönderiminde `NotificationCenter.getInstance()` üzerinden çalışır; `NotificationFactory` ile uygun kanal seçilir.

---

## Katmanlı Mimari

```
src/
├── presentation/          # UI — ekranlar, bileşenler, navigasyon, tema
│   ├── screens/
│   ├── components/
│   ├── navigation/
│   └── theme/
├── application/             # Uygulama servisleri ve senaryo orkestrasyonu
│   └── services/
├── domain/                  # İş kuralları, entity, interface, observer, factory
│   ├── entities/
│   ├── interfaces/
│   ├── observers/
│   └── factories/
└── infrastructure/          # Teknik altyapı — storage, singleton
    ├── storage/
    └── singleton/
```

| Katman | Sorumluluk |
|--------|------------|
| **Presentation** | Kullanıcı arayüzü, form, liste, navigasyon |
| **Application** | `AnnouncementService`, `NotificationService`; desenleri birleştirir |
| **Domain** | Duyuru/bildirim modelleri, Observer ve Factory tanımları |
| **Infrastructure** | `AsyncStorage` (`UserStorage`, `AnnouncementStorage`), `NotificationCenter` |

Bağımlılık yönü: **Presentation → Application → Domain ← Infrastructure**

---

## Kurulum

### Gereksinimler

- [Node.js](https://nodejs.org/) (LTS önerilir)
- npm veya yarn
- [Expo Go](https://expo.dev/go) (fiziksel cihazda test için) veya Android Studio / Xcode emülatörü

### Adımlar

```bash
# Depoyu klonlayın
git clone <repo-url>
cd AkilliKapmusMobil

# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm start
```

Terminalde:

- `a` — Android emülatör
- `i` — iOS simülatör (yalnızca macOS)
- QR kod — Expo Go ile fiziksel cihaz

### Diğer komutlar

```bash
npm run android   # Expo + Android
npm run ios       # Expo + iOS
npm run web       # Web tarayıcısı
```

### TypeScript kontrolü

```bash
npx tsc --noEmit
```

---

## Uygulama Ekranları

Alt menüde dört sekme bulunur:

| Sekme | Ekran | İşlev |
|-------|--------|--------|
| **Ana Sayfa** | `HomeScreen.tsx` | Toplam kullanıcı/duyuru özeti, son duyuru türü, aktif bildirim kanalları |
| **Kullanıcılar** | `UsersScreen.tsx` | Kullanıcı ekleme (ad, rol, bildirim tipi), kayıtlı liste, toplu silme |
| **Duyurular** | `AnnouncementsScreen.tsx` | Duyuru oluşturma (sınav/etkinlik), yayınlama, duyuru listesi |
| **Profil** | `ProfileScreen.tsx` | Kullanıcı bilgisi ve bildirim tercihi seçimi |

---

## Kalıcı Veri

| Depolama | Dosya | Anahtar içeriği |
|----------|-------|-----------------|
| Kullanıcılar | `src/infrastructure/storage/UserStorage.ts` | Ad, rol, bildirim tipi |
| Duyurular | `src/infrastructure/storage/AnnouncementStorage.ts` | Başlık, mesaj, tarih, duyuru tipi |

Uygulama kapatılıp açıldığında veriler `AsyncStorage` üzerinden otomatik yüklenir.

---

## Örnek Kullanım Senaryosu

### 1. Kullanıcı ekleme

1. **Kullanıcılar** sekmesine gidin.
2. Kullanıcı adı girin (ör. `Ahmet Yılmaz`).
3. Rol: **Öğrenci**, Bildirim: **SMS** seçin.
4. **Kullanıcıyı Kaydet** butonuna basın.

Öğretmen için örnek: `Ayşe Demir` — Rol: **Öğretmen**, Bildirim: **Email**.

### 2. Duyuru yayınlama

1. **Duyurular** sekmesine gidin.
2. Duyuru türü: **Sınav** veya **Etkinlik** seçin.
3. Mesaj alanına metin yazın (boş bırakılırsa fabrika varsayılan mesajı kullanılır).
4. **Duyuruyu Yayınla** butonuna basın.

### 3. Sistem davranışı (konsol)

```
Sınav Duyurusu oluşturuldu

Ahmet Yılmaz yeni duyuruyu aldı:
Sınav tarihi güncellendi
Ahmet Yılmaz için SMS bildirimi gönderildi

Ayşe Demir yeni duyuruyu aldı:
Sınav tarihi güncellendi
Ayşe Demir için Email bildirimi gönderildi
```

### 4. Özet ve liste

- **Ana Sayfa:** kullanıcı ve duyuru sayıları güncellenir.
- **Duyurular:** paylaşılan duyurular kart listesinde görünür.
- Uygulama yeniden başlatıldığında kayıtlar korunur.

---

## Proje Yapısı (Özet)

```
AkilliKapmusMobil/
├── App.tsx
├── index.ts
├── app.json
├── package.json
└── src/
    ├── presentation/
    ├── application/
    ├── domain/
    └── infrastructure/
```

---

## Lisans

Bu proje eğitim / ödev amaçlı geliştirilmiştir. Kullanım koşulları depo sahibi tarafından belirlenir.

---

## Geliştirici Notları

- Bildirimler şu an **simülasyon** modundadır (`console.log`); gerçek SMS/e-posta/push entegrasyonu `INotification` implementasyonları genişletilerek eklenebilir.
- `AnnouncementService` örneği `src/application/services/announcementServiceInstance.ts` üzerinden paylaşılır; Observer kayıtları sekmeler arası tutarlı kalır.
- Expo sürüm notları için: [Expo SDK 55 dokümantasyonu](https://docs.expo.dev/versions/v55.0.0/)
