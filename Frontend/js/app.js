const API = document.querySelector('meta[name="api-base"]')?.content || `${location.protocol}//${location.hostname || '127.0.0.1'}:8000/api`;
const API_ORIGIN = new URL(API).origin;
const translations = {
  'Explore':'Keşfet','Facilities':'Tesisler','Community':'Topluluk','Complaints':'Bildirimler','Insights':'İçgörüler','About':'Hakkında','Toggle theme':'Temayı değiştir','Change language':'Dili değiştir','Skip':'Atla','Notifications':'Bildirimler','Sign in':'Giriş yap','Know the place':'Yaşadığınız yeri','you':'siz','call home.':'eviniz bilin.','A clearer view of Ankara’s neighborhoods, built around local knowledge, useful data, and everyday voices.':'Yerel bilgi, yararlı veriler ve günlük deneyimlerle Ankara mahallelerine daha net bir bakış.','Explore neighborhoods':'Mahalleleri keşfet','How Neighborhoodly works':'Neighborhoodly nasıl çalışır','Discover your neighborhood. Understand your community.':'Mahallenizi keşfedin. Topluluğunuzu anlayın.','Scenes from Ankara':'Ankara’dan görüntüler','Automatically changing Ankara photographs':'Ankara fotoğrafları otomatik değişir','THE CITY, IN CONTEXT':'BAĞLAMIYLA ŞEHİR','Neighborhood signals':'Mahalle göstergeleri','Places':'Yerler','Heatmap':'Isı haritası','All categories':'Tüm kategoriler','Neighborhood center markers and publicly shared report locations. Scores and seeded records are illustrative, not official measurements. © OpenStreetMap contributors.':'Mahalle merkezleri ve herkese açık bildirim konumları. Puanlar ve örnek kayıtlar temsilidir; resmî ölçüm değildir. © OpenStreetMap katkıda bulunanlar.','START WITH A PLACE':'BİR YERDEN BAŞLAYIN','Explore Ankara':'Ankara’yı keşfedin','All neighborhoods ↗':'Tüm mahalleler ↗','FROM THE COMMUNITY':'TOPLULUKTAN','Local conversations':'Yerel sohbetler','Join the discussion ↗':'Sohbete katılın ↗','Neighborhood information platform · Ankara, Türkiye':'Mahalle bilgi platformu · Ankara, Türkiye','Community Rules PDF':'Topluluk Kuralları PDF','WELCOME BACK':'TEKRAR HOŞ GELDİNİZ','Username or email':'Kullanıcı adı veya e-posta','Password':'Şifre','Create an account':'Hesap oluştur','JOIN YOUR NEIGHBORHOOD':'MAHALLENİZE KATILIN','Create account':'Hesap oluştur','Full name':'Ad soyad','Email':'E-posta','Username':'Kullanıcı adı','Confirm password':'Şifreyi onayla','I have read and agree to the':'Okudum ve kabul ediyorum:','Register':'Kaydol','Back to sign in':'Girişe dön','Close':'Kapat','Ask Neighborhoodly':'Neighborhoodly’ye sorun','Neighborhoodly AI':'Neighborhoodly asistanı','New':'Yeni','Ask about neighborhoods, scores, or reported issues. Answers describe records currently held by this platform.':'Mahalleler, puanlar veya bildirilen sorunlar hakkında soru sorun. Yanıtlar platformdaki kayıtları açıklar.','Ask a neighborhood question':'Mahalle hakkında soru sorun','Ask about Ankara…':'Ankara hakkında sorun…','Need help understanding your neighborhood? Ask about areas, local services, or reported issues.':'Mahalleniz hakkında bilgi mi gerekiyor? Bölgeler, yerel hizmetler veya bildirilen sorunları sorun.','Dismiss greeting':'Mesajı kapat','Loading geocoded illustrative records…':'Koordinatlı örnek kayıtlar yükleniyor…','No geocoded records exist for this category. No heat has been generated. © OpenStreetMap contributors.':'Bu kategoride koordinatlı kayıt yok. Isı haritası oluşturulmadı. © OpenStreetMap katkıda bulunanlar.','NEIGHBORHOOD INDEX':'MAHALLE ENDEKSİ','Strength:':'Güçlü yön:','Focus:':'Gelişim alanı:','Neighborhood details':'Mahalle ayrıntıları','Resident accounts':'Yerleşik hesapları','Reports':'Bildirimler','Resolved reports':'Çözülen bildirimler','Average score':'Ortalama puan','No discussions match these filters yet.':'Bu filtrelere uygun sohbet yok.','No public discussions yet.':'Henüz herkese açık sohbet yok.','Add a comment or reply…':'Yorum veya yanıt ekleyin…','Send':'Gönder','Read full post →':'Yazının tamamını okuyun →','Reply':'Yanıtla','Remove':'Kaldır','Share a local question or observation…':'Yerel bir soru veya gözleminizi paylaşın…','Start a neighborhood discussion':'Mahalle sohbeti başlatın','Post discussion':'Sohbeti paylaş','You need a resident account to post or reply. Please follow the Community Rules.':'Paylaşım veya yanıt için yerleşik hesabı gerekir. Lütfen Topluluk Kurallarına uyun.','MAKE LOCAL ISSUES VISIBLE':'YEREL SORUNLARI GÖRÜNÜR KILIN','Submit a private report':'Özel bildirim gönderin','Neighborhood':'Mahalle','Category':'Kategori','Title':'Başlık','Description':'Açıklama','Latitude':'Enlem','Longitude':'Boylam','Submit report':'Bildirimi gönder','Your reports':'Bildirimleriniz','Click on the map to choose a location. Your report details are private to you and authorized reviewers.':'Konum seçmek için haritaya tıklayın. Bildirim ayrıntılarınızı yalnızca siz ve yetkili inceleyiciler görebilir.','Your neighborhoodly':'Neighborhoodly hesabınız','Profile and preferences':'Profil ve tercihler','Profile picture (PNG, JPEG or WebP, max 2 MB)':'Profil fotoğrafı (PNG, JPEG veya WebP, en fazla 2 MB)','Short biography':'Kısa biyografi','Save profile':'Profili kaydet','Your posts and comments':'Gönderileriniz ve yorumlarınız','Saved assistant conversations':'Kaydedilmiş asistan sohbetleri','ABOUT NEIGHBORHOODLY':'NEIGHBORHOODLY HAKKINDA','Our mission':'Misyonumuz','Our vision':'Vizyonumuz','Explore, understand, participate':'Keşfedin, anlayın, katılın','How it works':'Nasıl çalışır','Our values':'Değerlerimiz','CONTACT':'İLETİŞİM','Have a question about the platform?':'Platform hakkında sorunuz mu var?','Visit community':'Topluluğu ziyaret edin','Back to community':'Topluluğa dön','Thinking…':'Düşünüyor…','Mark all as read':'Tümünü okundu işaretle','Mark read':'Okundu işaretle','You are all caught up.':'Tüm bildirimleri gördünüz.','Your conversations will appear here.':'Sohbetleriniz burada görünür.','No neighborhoods match these filters.':'Bu filtrelere uygun mahalle yok.','No posts yet.':'Henüz gönderi yok.','No comments yet.':'Henüz yorum yok.','No reports yet.':'Henüz bildirim yok.','Status distribution':'Durum dağılımı','Reports by category':'Kategoriye göre bildirimler','Residents and access':'Kullanıcılar ve erişim','Dashboard':'Yönetim paneli','Profile':'Profil','Ask AI Assistant':'Yapay zekâ asistanına sorun','The map library is unavailable. The neighborhood list remains usable; coordinates can be entered manually.':'Harita kütüphanesi kullanılamıyor. Mahalle listesi kullanılabilir; koordinatlar elle girilebilir.'
};
Object.assign(translations, {
  'Park':'Park','Library':'Kütüphane','Health':'Sağlık','Transit':'Toplu taşıma','General':'Genel','Traffic':'Trafik','Public transportation':'Toplu taşıma','Green spaces':'Yeşil alanlar','Waste and cleanliness':'Atık ve temizlik','Noise':'Gürültü','Road maintenance':'Yol bakımı','Traffic and parking':'Trafik ve otopark','Public infrastructure':'Kamu altyapısı','Other':'Diğer','Street lighting':'Sokak aydınlatması','All districts':'Tüm ilçeler','All neighborhoods':'Tüm mahalleler','All topics':'Tüm konular','All types':'Tüm türler','All dimensions':'Tüm boyutlar','Safety':'Güvenlik','Cleanliness':'Temizlik','Transportation':'Ulaşım','Environment':'Çevre','Community':'Topluluk',
  'ANKARA · NEIGHBORHOOD INDEX':'ANKARA · MAHALLE ENDEKSİ','Every neighborhood has a story.':'Her mahallenin bir hikâyesi var.','Search neighborhoods…':'Mahalle ara…','Search neighborhoods':'Mahalle ara','All districts':'Tüm ilçeler','Any score':'Tüm puanlar','All dimensions':'Tüm boyutlar','Filter by district':'İlçeye göre filtrele','Minimum quality score':'En düşük kalite puanı','Filter by quality strength':'Güçlü kalite boyutuna göre filtrele','Safety':'Güvenlik','Cleanliness':'Temizlik','Transportation':'Ulaşım','Environment':'Çevre','LOCAL PLACES':'YEREL MEKÂNLAR','Facilities around the neighborhood':'Mahalledeki tesisler','Filter facilities':'Tesisleri filtrele','All types':'Tüm türler','Facility listings are illustrative records. Check the relevant district municipality for current services.':'Tesis listeleri temsilî kayıtlardır. Güncel hizmetleri ilgili ilçe belediyesinden kontrol edin.','PUBLIC DISCUSSIONS':'HERKESE AÇIK SOHBETLER','Community notes':'Topluluk notları','Search discussions…':'Sohbetlerde ara…','Search discussions':'Sohbetlerde ara','All neighborhoods':'Tüm mahalleler','All topics':'Tüm konular','Start a neighborhood discussion':'Mahalle sohbeti başlatın','Attach an image (PNG, JPEG or WebP, max 2 MB)':'Görsel ekle (PNG, JPEG veya WebP, en fazla 2 MB)','Street lighting':'Sokak aydınlatması','Waste and cleanliness':'Atık ve temizlik','Road maintenance':'Yol bakımı','Traffic and parking':'Trafik ve otopark','Green spaces':'Yeşil alanlar','Public infrastructure':'Kamu altyapısı','Click on the map to choose a location. Your report details are private to you and authorized reviewers.':'Konum seçmek için haritaya tıklayın. Bildirim ayrıntılarınızı yalnızca siz ve yetkili inceleyiciler görebilir.','Sign in to view report status.':'Bildirim durumunu görmek için giriş yapın.','NEIGHBORHOOD INSIGHTS':'MAHALLE İÇGÖRÜLERİ','Neighborhood scores':'Mahalle puanları','Calculated from this platform’s SQLite records using the published six-dimension weighting. Seeded scores and reports are illustrative and are not official measurements.':'Bu platformun SQLite kayıtlarındaki yayımlanmış altı boyutlu ağırlıklandırmayla hesaplanır. Örnek puan ve bildirimler temsilidir, resmî ölçüm değildir.','Allow my name and biography to appear on my public profile':'Adım ve biyografim herkese açık profilimde görünsün','Your posts and comments':'Gönderileriniz ve yorumlarınız','Saved assistant conversations':'Kaydedilmiş asistan sohbetleri','Profile picture':'Profil fotoğrafı','Neighborhoodly brings neighborhood information and community participation together in one place. It helps people explore local areas, understand available services, and make everyday concerns easier to discuss.':'Neighborhoodly, mahalle bilgilerini ve topluluk katılımını tek yerde buluşturur. Yerel bölgeleri keşfetmeye, hizmetleri anlamaya ve günlük konuları konuşmaya yardımcı olur.','Make neighborhood information easier to find and give residents practical ways to take part in local conversations.':'Mahalle bilgisini bulmayı kolaylaştırmak ve sakinlerin yerel sohbetlere katılması için pratik yollar sunmak.','A more connected Ankara where communities can make informed choices and work together on the places they share.':'Toplulukların bilinçli seçimler yapıp ortak yaşam alanları için birlikte çalıştığı, daha bağlı bir Ankara.','Neighborhood exploration':'Mahalle keşfi','Browse local profiles, geographic context, and neighborhood insights.':'Yerel profilleri, coğrafi bağlamı ve mahalle içgörülerini inceleyin.','Facilities discovery':'Tesis keşfi','Find listed parks, libraries, health services, and transit locations.':'Listelenen parkları, kütüphaneleri, sağlık hizmetlerini ve ulaşım noktalarını bulun.','Community discussions':'Topluluk sohbetleri','Share local observations and respond to neighbors respectfully.':'Yerel gözlemlerinizi paylaşın ve komşularınıza saygıyla yanıt verin.','Private issue reporting':'Özel sorun bildirimi','Submit concerns for your own records and authorized reviewers.':'Endişelerinizi kendi kayıtlarınız ve yetkili inceleyiciler için iletin.','Neighborhood insights':'Mahalle içgörüleri','Compare the published score dimensions and view public map layers.':'Yayımlanan puan boyutlarını karşılaştırın ve açık harita katmanlarını görüntüleyin.','Rule-based assistance':'Kural tabanlı yardım','Ask focused questions about the records and guidance available on the platform.':'Platformdaki kayıtlar ve bilgiler hakkında odaklı sorular sorun.','Explore, understand, participate':'Keşfedin, anlayın, katılın','Have a question about the platform?':'Platform hakkında sorunuz mu var?','Use the Community section to share a question, or contact the project team through the university channel where you found Neighborhoodly.':'Sorunuzu paylaşmak için Topluluk bölümünü kullanın veya Neighborhoodly’yi bulduğunuz üniversite kanalı üzerinden proje ekibine ulaşın.','The neighborhood is where the ordinary becomes shared.':'Mahalle, gündelik olanın paylaşıldığı yerdir.','Neighborhood Details':'Mahalle ayrıntıları','Image attached to discussion':'Sohbete eklenen görsel','comments':'yorum','Active':'Etkin','Blocked':'Engellendi','Deactivate':'Devre dışı bırak','Reactivate':'Yeniden etkinleştir','Status':'Durum','Priority':'Öncelik','Low':'Düşük','Medium':'Orta','High':'Yüksek','Critical':'Acil','Total reports':'Toplam bildirim','Pending':'Beklemede','In progress':'Sürüyor','Resolved':'Çözüldü','No reports yet.':'Henüz bildirim yok.','No discussions match these filters yet.':'Bu filtrelere uygun sohbet bulunamadı.','No public discussions yet.':'Henüz herkese açık sohbet yok.','Report updated.':'Bildirim güncellendi.','Report submitted.':'Bildirim gönderildi.','Your discussion is posted.':'Sohbetiniz paylaşıldı.','Profile picture updated.':'Profil fotoğrafı güncellendi.','You are signed in.':'Giriş yaptınız.','Account created. Sign in to continue.':'Hesap oluşturuldu. Devam etmek için giriş yapın.','Passwords do not match.':'Şifreler eşleşmiyor.','Choose an image under 2 MB.':'2 MB’den küçük bir görsel seçin.','Image upload failed.':'Görsel yüklenemedi.','Location selected from the map. You can adjust the coordinates below.':'Haritadan konum seçildi. Koordinatları aşağıdan değiştirebilirsiniz.','Report submitted. It is visible to you and authorized reviewers.':'Bildirim gönderildi. Bildirimi siz ve yetkili inceleyiciler görebilir.','Neighborhood index values are illustrative, not official measurements.':'Mahalle endeks değerleri temsilidir; resmî ölçüm değildir.','Listed facilities':'Listelenen tesisler','Recent public reports':'Son herkese açık bildirimler','Recent discussions':'Son sohbetler','No facility listings yet.':'Henüz tesis kaydı yok.','No public reports.':'Herkese açık bildirim yok.','No posts yet.':'Henüz gönderi yok.','Illustrative index':'Temsilî endeks','Sign in to open your profile.':'Profilinizi açmak için giriş yapın.','Sign in with a supervisor or administrator account to continue.':'Devam etmek için yönetici veya denetçi hesabıyla giriş yapın.','Sign in or create an account to submit a report.':'Bildirim göndermek için giriş yapın veya hesap oluşturun.','Please sign in.':'Lütfen giriş yapın.','Request failed.':'İstek başarısız oldu.','Could not start a secure session.':'Güvenli oturum başlatılamadı.','New conversation':'Yeni sohbet','Loading geocoded illustrative records…':'Koordinatlı temsilî kayıtlar yükleniyor…','Showing':'Gösterilen kayıt sayısı:','public report':'herkese açık bildirim','facility':'tesis'
});
Object.assign(translations, {
  'CSRF token missing or invalid. Reload the page and try again.':'CSRF belirteci eksik veya geçersiz. Sayfayı yenileyip tekrar deneyin.','Your account cannot perform this action.':'Hesabınız bu işlemi gerçekleştiremez.','Community Rules agreement is required.':'Topluluk Kuralları’nı kabul etmeniz gerekir.','Email or username already exists.':'E-posta veya kullanıcı adı zaten kullanılıyor.','Username or password is incorrect.':'Kullanıcı adı veya şifre hatalı.','Upload kind must be post or avatar.':'Yükleme türü gönderi veya profil fotoğrafı olmalıdır.','Images must be 2 MB or smaller.':'Görseller en fazla 2 MB olmalıdır.','Upload a valid PNG, JPEG or WebP image up to 4096 × 4096 pixels.':'4096 × 4096 piksele kadar geçerli PNG, JPEG veya WebP görsel yükleyin.','Public profile not found.':'Herkese açık profil bulunamadı.','Neighborhood not found.':'Mahalle bulunamadı.','Map source must be reports or facilities.':'Harita kaynağı bildirimler veya tesisler olmalıdır.','Provide a status or priority update.':'Durum veya öncelik güncellemesi sağlayın.','Choose a valid complaint status and priority.':'Geçerli bildirim durumu ve önceliği seçin.','Complaint not found.':'Bildirim bulunamadı.','Post not found.':'Gönderi bulunamadı.','Reply must reference a comment on this post.':'Yanıt, bu gönderideki bir yoruma bağlı olmalıdır.','Notification not found.':'Bildirim bulunamadı.','Conversation not found.':'Sohbet bulunamadı.','Language must be en or tr.':'Dil en veya tr olmalıdır.','Read':'Okundu','User not found.':'Kullanıcı bulunamadı.','You cannot deactivate your own account.':'Kendi hesabınızı devre dışı bırakamazsınız.','Comment not found.':'Yorum bulunamadı.','Install Matplotlib to generate charts.':'Grafik oluşturmak için Matplotlib kurun.','Community rules PDF is not generated yet.':'Topluluk kuralları PDF dosyası henüz oluşturulmadı.',
  'OPERATIONS':'İŞLEMLER','Municipality dashboard':'Belediye yönetim paneli','YOUR NEIGHBORHOODLY':'NEIGHBORHOODLY HESABINIZ','Better conversations start with a clearer picture.':'Daha net bir bakış, daha iyi sohbetlerin başlangıcıdır.','Explore neighborhoods and facilities on the map or list.':'Haritada veya listede mahalleleri ve tesisleri keşfedin.','Create an account to join discussions, save a profile, and submit private reports.':'Sohbetlere katılmak, profil oluşturmak ve özel bildirim göndermek için hesap açın.','Use filters and insights to understand the information currently available.':'Mevcut bilgileri anlamak için filtreleri ve içgörüleri kullanın.','Administrators review community reports and keep shared spaces usable.':'Yöneticiler topluluk bildirimlerini inceler ve ortak alanların kullanılabilir kalmasına yardımcı olur.','Transparency:':'Şeffaflık:','Accessibility:':'Erişilebilirlik:','Participation:':'Katılım:','Data awareness:':'Veri farkındalığı:','explain how information is collected and calculated.':'bilgilerin nasıl toplandığını ve hesaplandığını açıklamak.','make core information clear across devices.':'temel bilgileri tüm cihazlarda anlaşılır kılmak.','support constructive local involvement.':'yapıcı yerel katılımı desteklemek.','distinguish illustrative records from official facts.':'temsili kayıtları resmî bilgilerden ayırmak.','No facility listings yet.':'Henüz tesis kaydı yok.','No public reports.':'Herkese açık bildirim yok.','Recent discussions':'Son sohbetler','Report a local issue':'Yerel bir sorunu bildirin','Ask about neighborhoods, scores, facilities, or local issues.':'Mahalleler, puanlar, tesisler veya yerel sorunlar hakkında sorun.','ILLUSTRATIVE INDEX':'TEMSİLÎ ENDEKS','Neighborhood index values are illustrative, not official measurements.':'Mahalle endeks değerleri temsilidir; resmî ölçüm değildir.'
});
let language = (() => { try { return localStorage.getItem('neighborhoodly-language') === 'tr' ? 'tr' : 'en'; } catch { return 'en'; } })();
const tr = value => language === 'tr' ? (translations[value] || value) : value;
const dimensionLabel = value => language !== 'tr' ? value : ({ safety:'Güvenlik', cleanliness:'Temizlik', transportation:'Ulaşım', transport:'Ulaşım', environment:'Çevre', facilities:'Tesisler', community:'Topluluk memnuniyeti' }[String(value).toLowerCase()] || value);
function displayDescription(value) {
  if (language !== 'tr') return value;
  let match = String(value).match(/^(.+) neighborhood in (.+), Ankara\. Published index values are illustrative and not official measurements\.$/);
  if (match) return `${match[1]} mahallesi, ${match[2]}, Ankara. Yayımlanan endeks değerleri temsilidir ve resmî ölçüm değildir.`;
  if (value === 'Illustrative facility listing; check with the relevant district municipality for current services.') return 'Temsilî tesis kaydıdır; güncel hizmetleri ilgili ilçe belediyesinden kontrol edin.';
  return value;
}
function displayFacilityName(value) {
  if (language !== 'tr') return value;
  return String(value).replace(/ (Public park|Public library|Health centre|Transit stop)$/i, (_, kind) => ` ${{ 'Public park':'Halk parkı', 'Public library':'Halk kütüphanesi', 'Health centre':'Sağlık merkezi', 'Transit stop':'Toplu taşıma durağı' }[kind]}`);
}
function localize(root = document) {
  const dictionary = language === 'tr' ? translations : Object.fromEntries(Object.entries(translations).map(([en, trText]) => [trText, en]));
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node; while ((node = walker.nextNode())) {
    if (node.parentElement?.closest('.human,[data-user-content]')) continue;
    const value = node.nodeValue.trim();
    if (node.parentElement?.tagName === 'OPTION') {
      const option = node.parentElement, original = option.dataset.localeOriginal || value;
      option.dataset.localeOriginal = original;
      if (!option.hasAttribute('value')) option.value = original;
      const localized = language === 'tr' ? (translations[original] || original) : original;
      node.nodeValue = node.nodeValue.replace(value, localized);
    } else if (dictionary[value]) node.nodeValue = node.nodeValue.replace(value, dictionary[value]);
  }
  root.querySelectorAll?.('[placeholder],[title],[aria-label]').forEach(el => ['placeholder','title','aria-label'].forEach(attr => { if (dictionary[el.getAttribute(attr)]) el.setAttribute(attr, dictionary[el.getAttribute(attr)]); }));
  document.documentElement.lang = language;
}
const state = { areas: [], reports: [], facilities: [], user: null, csrf: null, map: null, mapLayer: null, areaPins: [], reportPins: [], heatLayer: null, heatPoints: null, conversationId: null, drag: null, mapRequest: 0 };
const $ = (selector, root = document) => root.querySelector(selector);
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
$('#language-toggle').textContent = language.toUpperCase();
document.title = language === 'tr' ? 'Neighborhoodly — Ankara’yı birlikte anlayalım' : 'Neighborhoodly — Ankara, understood together';
$('#language-toggle').onclick = () => { language = language === 'en' ? 'tr' : 'en'; try { localStorage.setItem('neighborhoodly-language', language); } catch {} document.documentElement.lang = language; document.documentElement.dataset.language = language; document.title = language === 'tr' ? 'Neighborhoodly — Ankara’yı birlikte anlayalım' : 'Neighborhoodly — Ankara, understood together'; $('#language-toggle').textContent = language.toUpperCase(); localize(); $('#home h1').innerHTML = language === 'tr' ? 'Eviniz dediğiniz yeri<br><em>tanıyın.</em>' : 'Know the place<br>you <em>call home.</em>'; if ($('#today')) $('#today').textContent = new Intl.DateTimeFormat(language === 'tr' ? 'tr-TR' : 'en', { dateStyle: 'long' }).format(new Date()).toLocaleUpperCase(language === 'tr' ? 'tr-TR' : 'en'); populateMapCategories(); if (state.areas.length) { $('#featured').innerHTML = state.areas.slice(0, 3).map(scoreCard).join(''); renderAreaCards(); loadFacilities(); } if ($('#heat').classList.contains('selected')) updateMapReports(); };
localize();
$('#home h1').innerHTML = language === 'tr' ? 'Eviniz dediğiniz yeri<br><em>tanıyın.</em>' : 'Know the place<br>you <em>call home.</em>';
// Watch newly rendered UI only; observing characterData makes translated text trigger itself repeatedly.
new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => { if (node.nodeType === Node.ELEMENT_NODE) localize(node); else if (node.nodeType === Node.TEXT_NODE) localize(node.parentElement); }))).observe(document.body, { childList: true, subtree: true });

async function api(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  if (['POST', 'PATCH', 'PUT', 'DELETE'].includes(method) && !state.csrf) {
    const tokenResponse = await fetch(`${API}/auth/csrf`, { credentials: 'include' });
    if (!tokenResponse.ok) throw new Error(tr('Could not start a secure session.'));
    state.csrf = (await tokenResponse.json()).csrf_token;
  }
  const headers = { ...(options.body ? { 'Content-Type': 'application/json' } : {}), ...(state.csrf ? { 'X-CSRF-Token': state.csrf } : {}), ...(options.headers || {}) };
  const response = await fetch(`${API}${path}`, { credentials: 'include', ...options, headers });
  const type = response.headers.get('content-type') || '';
  const result = type.includes('application/json') ? await response.json() : await response.text();
  if (!response.ok) throw new Error(tr(result.detail || 'Request failed.'));
  return result;
}

function notify(message) { const box = $('#toast'); if (!box) return; box.textContent = message; box.classList.add('show'); setTimeout(() => box.classList.remove('show'), 3500); }
function setTheme() {
  const light = localStorage.theme === 'light'; document.body.classList.toggle('light', light);
  if (state.map) { state.map.removeLayer(state.mapLayer); setMapTiles(); }
  if ($('#quality-chart')) loadChart();
}
$('#theme').onclick = () => { localStorage.theme = document.body.classList.contains('light') ? 'dark' : 'light'; setTheme(); };
if (localStorage.theme === 'light') document.body.classList.add('light');
$('#menu').onclick = () => $('#nav').classList.toggle('open');
$('#nav').addEventListener('click', event => { if (event.target.closest('a')) $('#nav').classList.remove('open'); });
$('#today').textContent = new Intl.DateTimeFormat(language === 'tr' ? 'tr-TR' : 'en', { dateStyle: 'long' }).format(new Date()).toLocaleUpperCase(language === 'tr' ? 'tr-TR' : 'en');
function updateActiveNav() {
  const target = location.hash || '#home';
  document.querySelectorAll('#nav a').forEach(link => {
    const active = link.getAttribute('href') === target || (target.startsWith('#post/') && link.getAttribute('href') === '#community');
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', updateActiveNav); updateActiveNav();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.addEventListener('pointermove', event => {
    const x = (event.clientX / innerWidth - .5) * 8, y = (event.clientY / innerHeight - .5) * 8;
    const ambient = $('.ambient'); if (ambient) ambient.style.transform = `translate3d(${x}px,${y}px,0)`;
  }, { passive: true });
}

function scoreCard(n) {
  const dimensions = Object.entries(n.scores).sort((a,b) => b[1]-a[1]);
  return `<article class="card"><div class="card-top"><div><h3>${esc(n.name)}</h3><span class="tag">${esc(n.district)}</span></div><span class="score">${n.overall}</span></div><div class="scoreline"><i style="width:${n.overall}%"></i></div><p>${esc(displayDescription(n.description))}</p><small>${tr('NEIGHBORHOOD INDEX')} · /100</small><p class="caption">${language === 'tr' ? 'Güçlü yön' : 'Strength'}: ${esc(dimensionLabel(dimensions[0][0]))} · ${language === 'tr' ? 'Gelişim alanı' : 'Focus'}: ${esc(dimensionLabel(dimensions[dimensions.length-1][0]))}</p><button class="text-button detail-button" data-id="${n.id}">${tr('Neighborhood details')} <i data-lucide="arrow-up-right" aria-hidden="true"></i></button></article>`;
}
function statCards(s) {
  const rows = [['neighborhoods', 'Neighborhoods'], ['residents', 'Resident accounts'], ['complaints', 'Reports'], ['resolved', 'Resolved reports'], ['average_score', 'Average score']];
  $('#stats').innerHTML = rows.map(([key, title]) => `<div class="stat"><strong>${esc(s[key])}</strong><span>${title}${key === 'average_score' ? ' / 100' : ''}</span></div>`).join('');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    observer.unobserve(entry.target);
    const value = Number(entry.target.textContent); if (!Number.isFinite(value)) return;
    const start = performance.now(), duration = 650;
    const tick = now => { const progress = Math.min(1, (now - start) / duration); entry.target.textContent = (value * (1 - Math.pow(1 - progress, 3))).toFixed(Number.isInteger(value) ? 0 : 1); if (progress < 1) requestAnimationFrame(tick); };
    entry.target.textContent = '0'; requestAnimationFrame(tick);
  }), { threshold: .5 });
  $('#stats').querySelectorAll('strong').forEach(node => observer.observe(node));
}

function setMapTiles() {
  state.mapLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors', maxZoom: 19, minZoom: 3, detectRetina: true
  }).addTo(state.map);
}
function initMap() {
  if (!window.L) { $('#map').insertAdjacentHTML('afterend', '<p class="caption">The map library is unavailable. The neighborhood list remains usable; coordinates can be entered manually.</p>'); return; }
  state.map = L.map('map', { scrollWheelZoom: false }).setView([39.92, 32.85], 11); setMapTiles();
  state.areaPins = state.areas.map(n => L.marker([n.lat, n.lon]).bindPopup(`<b>${esc(n.name)}</b><br>${esc(n.district)}<br>Neighborhood index: ${n.overall}`).addTo(state.map));
  state.reportPins = state.reports.map(c => L.circleMarker([c.lat, c.lon], { radius: 7, color: '#f28a45', fillColor: '#f28a45', fillOpacity: .8 }).bindPopup(`${esc(c.category)} · ${esc(c.neighborhood)} · public report location`));
  if (L.heatLayer) state.heatLayer = L.heatLayer([], { radius: 30, blur: 20, maxZoom: 15, gradient: { .15: '#ffe4df', .4: '#ff9b87', .7: '#e94c3c', 1: '#8f1616' } });
  requestAnimationFrame(() => state.map.invalidateSize());
  state.map.on('click', event => {
    const form = $('#complaint-form'); if (!form) return;
    form.elements.lat.value = event.latlng.lat.toFixed(6); form.elements.lon.value = event.latlng.lng.toFixed(6);
    const nearest = state.areas.slice().sort((a, b) => distance(a, event.latlng) - distance(b, event.latlng))[0];
    if (nearest) form.elements.neighborhood_id.value = nearest.id;
    $('#complaint-msg').textContent = 'Location selected from the map. You can adjust the coordinates below.';
  });
}
function distance(n, point) { return (n.lat - point.lat) ** 2 + (n.lon - point.lng) ** 2; }
$('#markers').onclick = () => { if (!state.map) return; state.mapRequest++; $('#markers').classList.add('selected'); $('#heat').classList.remove('selected'); state.reportPins.forEach(pin => state.map.removeLayer(pin)); if(state.heatLayer)state.map.removeLayer(state.heatLayer); if (state.heatPoints) state.map.removeLayer(state.heatPoints); state.areaPins.forEach(pin => pin.addTo(state.map)); state.reportPins.forEach(pin => pin.addTo(state.map)); const caption = $('.map-section .caption'); if (caption) caption.textContent = 'Neighborhood center markers and publicly shared report locations. Scores and seeded records are illustrative, not official measurements. © OpenStreetMap contributors.'; };
async function updateMapReports() {
  if (!state.map || !$('#heat').classList.contains('selected')) return;
  const requestId = ++state.mapRequest, selected = $('#map-category').value;
  const [source, category] = selected ? selected.split('|', 2) : ['reports', ''];
  const params = new URLSearchParams({ source }); if (category) params.set('category', category);
  const caption = $('.map-section .caption'); if (caption) caption.textContent = 'Loading geocoded illustrative records…';
  try {
    const rows = await api(`/map/heatmap?${params}`); if (requestId !== state.mapRequest) return;
    state.reportPins.forEach(pin => state.map.removeLayer(pin)); state.areaPins.forEach(pin => state.map.removeLayer(pin));
    if (state.heatPoints) state.map.removeLayer(state.heatPoints);
    if (state.heatLayer) state.heatLayer.setLatLngs(rows.map(point => [point.lat, point.lon, 1])).addTo(state.map);
    else if (rows.length) { state.heatPoints = L.layerGroup(rows.map(point => L.circleMarker([point.lat, point.lon], { radius: 8, color: '#c52828', fillColor: '#e54848', fillOpacity: .65, weight: 1 }).bindPopup(`${esc(point.category)} · ${esc(source === 'reports' ? 'Public report location' : 'Facility location')}`))).addTo(state.map); }
    if (caption) caption.textContent = rows.length ? (language === 'tr' ? `${rows.length} koordinatlı ${source === 'reports' ? 'herkese açık bildirim' : 'tesis'} kaydı gösteriliyor.${state.heatLayer ? '' : ' Isı eklentisi kullanılamıyor; kayıtlar gerçek konumlarında nokta olarak gösteriliyor.'} Puanlar ve örnek kayıtlar temsilidir, resmî ölçüm değildir. © OpenStreetMap katkıda bulunanlar.` : `Showing ${rows.length} geocoded ${source === 'reports' ? 'public report' : 'facility'} records.${state.heatLayer ? '' : ' Heat plugin unavailable; showing points at their actual locations.'} Scores and seeded records are illustrative, not official measurements. © OpenStreetMap contributors.`) : (language === 'tr' ? 'Bu kategori için koordinatlı kayıt yok. Yanıltıcı bir ısı haritası oluşturulmadı. © OpenStreetMap katkıda bulunanlar.' : 'No geocoded records exist for this category. No heat has been generated. © OpenStreetMap contributors.');
  } catch (error) { if (caption) caption.textContent = error.message; }
}
$('#heat').onclick = () => { if (!state.map) return; $('#heat').classList.add('selected'); $('#markers').classList.remove('selected'); state.areaPins.forEach(pin => state.map.removeLayer(pin)); updateMapReports(); };
function populateMapCategories() {
  const value = $('#map-category').value;
  const reportCategories = [...new Set(state.reports.map(item => item.category))].sort();
  const facilityKinds = [...new Set(state.facilities.map(item => item.kind))].sort();
  const options = [
    ...reportCategories.map(item => [`reports|${item}`, `${tr(item)} · ${language === 'tr' ? 'bildirim' : 'report'}`]),
    ...facilityKinds.map(item => [`facilities|${item}`, `${tr(item)} · ${language === 'tr' ? 'tesis' : 'facility'}`])
  ];
  $('#map-category').innerHTML = `<option value="">${language === 'tr' ? 'Tüm kategoriler' : 'All categories'}</option>` + options.map(([key, label]) => `<option value="${esc(key)}">${esc(label)}</option>`).join('');
  if (options.some(([key]) => key === value)) $('#map-category').value = value;
}
$('#map-category').onchange = updateMapReports;

function sectionMarkup() {
  $('#app').insertAdjacentHTML('beforeend', `
    <section class="section" id="explore"><div class="section-head"><div><p class="eyebrow">ANKARA · NEIGHBORHOOD INDEX</p><h2>Every neighborhood has a story.</h2></div><div class="filters"><input id="area-search" placeholder="Search neighborhoods…" aria-label="Search neighborhoods"><select id="district-filter" aria-label="Filter by district"><option value="">All districts</option></select><select id="score-filter" aria-label="Minimum quality score"><option value="0">Any score</option><option value="65">65+</option><option value="70">70+</option><option value="75">75+</option><option value="80">80+</option></select><select id="dimension-filter" aria-label="Filter by quality strength"><option value="">All dimensions</option><option value="safety">Safety</option><option value="cleanliness">Cleanliness</option><option value="transportation">Transportation</option><option value="environment">Environment</option><option value="facilities">Facilities</option><option value="community">Community</option></select></div></div><div id="all-cards" class="cards"></div><div id="detail-panel"></div></section>
    <section class="section" id="facilities"><div class="section-head"><div><p class="eyebrow">LOCAL PLACES</p><h2>Facilities around the neighborhood</h2></div><select id="facility-filter" aria-label="Filter facilities"><option value="">All types</option><option>Park</option><option>Library</option><option>Health</option><option>Transit</option></select></div><div id="facility-list" class="cards"></div><p class="caption">Facility listings are illustrative records. Check the relevant district municipality for current services.</p></section>
    <section class="section" id="community"><div class="section-head"><div><p class="eyebrow">PUBLIC DISCUSSIONS</p><h2>Community notes</h2></div><div class="filters"><input id="post-search" placeholder="Search discussions…" aria-label="Search discussions"><select id="post-district"><option value="">All districts</option></select><select id="post-area"><option value="">All neighborhoods</option></select><select id="post-category"><option value="">All topics</option><option>Traffic</option><option>Public transportation</option><option>Safety</option><option>Cleanliness</option><option>Facilities</option><option>Green spaces</option><option>General</option></select></div></div><form id="post-form" class="card form"><h3>Start a neighborhood discussion</h3><select name="neighborhood_id" required></select><select name="category"><option>General</option><option>Traffic</option><option>Public transportation</option><option>Safety</option><option>Cleanliness</option><option>Facilities</option><option>Green spaces</option></select><textarea name="body" maxlength="2000" placeholder="Share a local question or observation…" required></textarea><label>Attach an image (PNG, JPEG or WebP, max 2 MB)<input name="image" type="file" accept="image/png,image/jpeg,image/webp"></label><button class="button primary">Post discussion</button><p class="caption">You need a resident account to post or reply. Please follow the Community Rules.</p></form><div id="all-posts" class="posts"></div></section>
    <section class="section" id="complaints"><div class="section-head"><div><p class="eyebrow">MAKE LOCAL ISSUES VISIBLE</p><h2>Submit a private report</h2></div></div><div class="complaint-layout"><form id="complaint-form" class="card form"><label>Neighborhood<select name="neighborhood_id" required></select></label><label>Category<select name="category"><option>Street lighting</option><option>Waste and cleanliness</option><option>Noise</option><option>Road maintenance</option><option>Public transportation</option><option>Traffic and parking</option><option>Safety</option><option>Green spaces</option><option>Public infrastructure</option><option>Other</option></select></label><label>Title<input name="title" maxlength="150" required></label><label>Description<textarea name="description" maxlength="3000" required></textarea></label><div class="coordinate-fields"><label>Latitude<input name="lat" type="number" step="any" required></label><label>Longitude<input name="lon" type="number" step="any" required></label></div><button class="button primary">Submit report</button><p class="caption" id="complaint-msg">Click on the map to choose a location. Your report details are private to you and authorized reviewers.</p></form><div class="card"><h3>Your reports</h3><div id="my-complaints"><p class="caption">Sign in to view report status.</p></div></div></div></section>
    <section class="section" id="insights"><div class="section-head"><div><p class="eyebrow">NEIGHBORHOOD INSIGHTS</p><h2>Neighborhood scores</h2></div></div><div id="quality-chart" class="chart-frame" aria-label="Neighborhood quality comparison chart"></div><p class="caption">Calculated from this platform’s SQLite records using the published six-dimension weighting. Seeded scores and reports are illustrative and are not official measurements.</p></section>
    <section class="section" id="profile"><div class="section-head"><div><p class="eyebrow">YOUR NEIGHBORHOODLY</p><h2>Profile and preferences</h2></div></div><form id="profile-form" class="card form"><img id="avatar-preview" class="avatar hidden" alt="Profile picture"><label>Profile picture (PNG, JPEG or WebP, max 2 MB)<input id="avatar-file" type="file" accept="image/png,image/jpeg,image/webp"></label><label>Full name<input name="name" maxlength="100" required></label><label>Short biography<textarea name="bio" maxlength="500"></textarea></label><label class="check"><input name="public" type="checkbox"><span>Allow my name and biography to appear on my public profile</span></label><button class="button primary">Save profile</button></form><div id="profile-activity" class="card"><h3>Your posts and comments</h3><div id="activity-content"></div></div><div id="assistant-history" class="card"><h3>Saved assistant conversations</h3><div id="conversation-list"></div></div></section>
    <section class="section hidden" id="municipality-dashboard"><div class="section-head"><div><p class="eyebrow">OPERATIONS</p><h2>Municipality dashboard</h2></div></div><div id="admin-content"></div></section>
    <section class="section about-page" id="about"><div class="about-intro"><p class="eyebrow">ABOUT NEIGHBORHOODLY</p><h2>Better conversations start with a clearer picture.</h2><p class="lead">Neighborhoodly brings neighborhood information and community participation together in one place. It helps people explore local areas, understand available services, and make everyday concerns easier to discuss.</p></div><div class="about-grid"><article class="card"><i data-lucide="target" aria-hidden="true"></i><h3>Our mission</h3><p>Make neighborhood information easier to find and give residents practical ways to take part in local conversations.</p></article><article class="card"><i data-lucide="eye" aria-hidden="true"></i><h3>Our vision</h3><p>A more connected Ankara where communities can make informed choices and work together on the places they share.</p></article></div><h3 class="about-heading">Explore, understand, participate</h3><div class="about-features"><article><i data-lucide="map-pin" aria-hidden="true"></i><div><b>Neighborhood exploration</b><p>Browse local profiles, geographic context, and neighborhood insights.</p></div></article><article><i data-lucide="building-2" aria-hidden="true"></i><div><b>Facilities discovery</b><p>Find listed parks, libraries, health services, and transit locations.</p></div></article><article><i data-lucide="messages-square" aria-hidden="true"></i><div><b>Community discussions</b><p>Share local observations and respond to neighbors respectfully.</p></div></article><article><i data-lucide="clipboard-list" aria-hidden="true"></i><div><b>Private issue reporting</b><p>Submit concerns for your own records and authorized reviewers.</p></div></article><article><i data-lucide="layers-3" aria-hidden="true"></i><div><b>Neighborhood insights</b><p>Compare the published score dimensions and view public map layers.</p></div></article><article><i data-lucide="sparkles" aria-hidden="true"></i><div><b>Rule-based assistance</b><p>Ask focused questions about the records and guidance available on the platform.</p></div></article></div><div class="about-grid about-bottom"><article class="card"><h3>How it works</h3><ol><li>Explore neighborhoods and facilities on the map or list.</li><li>Create an account to join discussions, save a profile, and submit private reports.</li><li>Use filters and insights to understand the information currently available.</li><li>Administrators review community reports and keep shared spaces usable.</li></ol></article><article class="card"><h3>Our values</h3><ul><li><b>Transparency:</b> explain how information is collected and calculated.</li><li><b>Accessibility:</b> make core information clear across devices.</li><li><b>Participation:</b> support constructive local involvement.</li><li><b>Data awareness:</b> distinguish illustrative records from official facts.</li></ul></article></div><div class="contact-panel"><div><p class="eyebrow">CONTACT</p><h3>Have a question about the platform?</h3><p>Use the Community section to share a question, or contact the project team through the university channel where you found Neighborhoodly.</p></div><a class="button primary" href="#community">Visit community <i data-lucide="arrow-up-right" aria-hidden="true"></i></a></div></section><section class="section hidden" id="post-detail" aria-live="polite"></section>`);
  renderIcons();
}

function renderIcons(root = document) {
  if (window.lucide?.createIcons) window.lucide.createIcons({ root, attrs: { 'stroke-width': 1.8 } });
}
function startHeroCarousel() {
  const slides = [...document.querySelectorAll('.hero-slide')];
  if (slides.length < 2) return;
  let active = 0;
  window.setInterval(() => {
    slides[active].classList.remove('is-active');
    active = (active + 1) % slides.length;
    slides[active].classList.add('is-active');
  }, 5500);
}

// These sections supply controls whose handlers are attached below. Build them
// before binding those handlers; data is filled in later by load().
sectionMarkup();

function postHtml(post) {
  return `<article class="post" data-post="${post.id}"><small>${esc(post.neighborhood)} · ${esc(post.district)} · ${esc(post.category)} · @${esc(post.author)} · ${new Date(post.created_at).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US')}</small><p><span data-user-content>${esc(post.body)}</span></p>${post.image_url?`<img class="post-image" src="${API_ORIGIN}${esc(post.image_url)}" alt="Image attached to discussion">`:""}<div class="post-actions"><button class="pill like-button" data-id="${post.id}"><i data-lucide="heart" aria-hidden="true"></i> ${post.likes}</button><span>${post.comments.length} comments</span>${state.user?.role==='admin'?`<button class="text-button delete-post" data-id="${post.id}">Remove</button>`:''}</div><div class="comment-list">${post.comments.map(comment => `<p class="comment"><b>@${esc(comment.author)}</b> <span data-user-content>${esc(comment.body)}</span> <button class="text-button reply-button" data-id="${post.id}" data-parent="${comment.id}">Reply</button>${state.user?.role==='admin'?`<button class="text-button delete-comment" data-id="${comment.id}">Remove</button>`:''}</p>`).join('')}</div><form class="comment-form" data-post="${post.id}"><input name="body" placeholder="Add a comment or reply…" maxlength="1000" required><button class="pill">Send</button></form></article>`;
}
function postPreviewHtml(post) {
  const title = (post.body.split(/[.!?\n]/, 1)[0] || post.body).slice(0, 90);
  return `<article class="post post-compact"><small>@${esc(post.author)} · ${esc(post.neighborhood)} · ${new Date(post.created_at).toLocaleDateString(language === 'tr' ? 'tr-TR' : 'en-US')}</small><h3 data-user-content>${esc(title)}</h3>${post.image_url?`<img class="post-image" src="${API_ORIGIN}${esc(post.image_url)}" alt="Image attached to discussion" loading="lazy">`:''}<p><span data-user-content>${esc(post.body.slice(0, 180))}${post.body.length>180?'…':''}</span></p><div class="post-card-footer"><span class="tag">${esc(post.category)}</span><a class="text-link" href="#post/${post.id}">Read full post →</a></div></article>`;
}
async function loadPosts() {
  const params = new URLSearchParams(); if ($('#post-search')?.value) params.set('q', $('#post-search').value); if ($('#post-area')?.value) params.set('neighborhood_id', $('#post-area').value); if ($('#post-district')?.value) params.set('district', $('#post-district').value); if ($('#post-category')?.value) params.set('category', $('#post-category').value);
  try { const posts = await api(`/community/posts?${params}`); $('#all-posts').innerHTML = posts.map(postPreviewHtml).join('') || '<p class="caption">No discussions match these filters yet.</p>'; $('#preview').innerHTML = posts.slice(0, 2).map(postPreviewHtml).join('') || '<p class="caption">No public discussions yet.</p>'; renderIcons(); }
  catch (error) { $('#all-posts').innerHTML = `<p class="caption">${esc(error.message)}</p>`; }
}
async function loadFacilities() {
  const type = $('#facility-filter').value; const data = state.facilities.filter(f => !type || f.kind === type);
  $('#facility-list').innerHTML = data.map(f => `<article class="card facility-card"><span class="tag">${esc(tr(f.kind))}</span><h3>${esc(displayFacilityName(f.name))}</h3><p>${esc(f.neighborhood)} · ${esc(displayDescription(f.description))}</p></article>`).join('');
}
function renderComplaints(rows) {
  $('#my-complaints').innerHTML = rows.length ? rows.map(c => `<article class="report-row"><b>${esc(c.title)}</b><span>${esc(c.neighborhood)} · ${esc(c.category)}</span><span class="tag">${esc(c.status)}</span></article>`).join('') : '<p class="caption">No reports yet.</p>';
}
async function loadMyComplaints() { if (!state.user) { renderComplaints([]); return; } try { renderComplaints(await api('/complaints')); } catch (e) { $('#my-complaints').textContent = e.message; } }

async function loadChart() {
  try {
    const response = await fetch(`${API}/insights/quality.svg?theme=${document.body.classList.contains('light') ? 'light' : 'dark'}&t=${Date.now()}`, { credentials: 'include' });
    if (!response.ok) throw new Error('Chart could not be generated.');
    const svg = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement;
    $('#quality-chart').replaceChildren(document.importNode(svg, true));
  } catch (error) { $('#quality-chart').textContent = error.message; }
}

async function loadDetail(id) {
  const data = await api(`/neighborhoods/${id}`);
  $('#detail-panel').innerHTML = `<article class="detail-card"><button id="close-detail" class="text-button">${tr('Close')}</button><p class="eyebrow">${esc(data.district)} · ${language === 'tr' ? 'TEMSİLÎ ENDEKS' : 'ILLUSTRATIVE INDEX'}</p><h2>${esc(data.name)}</h2><p>${esc(displayDescription(data.description))}</p><div class="dimension-grid">${Object.entries(data.scores).map(([key, value]) => `<div><span>${esc(dimensionLabel(key))}</span><b>${value}/100</b><i style="width:${value}%"></i></div>`).join('')}</div><p class="caption">${tr('Neighborhood index values are illustrative, not official measurements.')}</p><h3>${tr('Listed facilities')}</h3><p>${data.facilities.map(f => esc(f.name)).join(' · ') || tr('No facility listings yet.')}</p><h3>${tr('Recent public reports')}</h3><p>${data.recent_reports.map(c => `${esc(tr(c.category))} · ${esc(tr(c.status))}`).join('<br>') || tr('No public reports.')}</p><h3>${tr('Recent discussions')}</h3><p>${data.discussions.map(p => `<span data-user-content>${esc(p.body)}</span>`).join('<br>') || tr('No posts yet.')}</p><a class="button primary" href="#complaints">${tr('Report a local issue')}</a></article>`;
  renderIcons($('#detail-panel'));
  $('#close-detail').onclick = () => { $('#detail-panel').innerHTML = ''; };
}

async function loadAdmin() {
  if (!state.user || !['admin', 'supervisor'].includes(state.user.role)) { $('#municipality-dashboard').classList.add('hidden'); return; }
  $('#municipality-dashboard').classList.remove('hidden');
  try {
    const data = await api('/admin/summary');
    const categoryRows = Object.entries(data.categories).sort((a,b) => b[1]-a[1]);
    const statuses = Object.fromEntries(['Submitted','Under Review','In Progress','Resolved','Rejected'].map(status => [status, data.complaints.filter(c => c.status === status).length]));
    $('#admin-content').innerHTML = `<div class="stats admin-stats">${[['total','Total reports'],['pending','Pending'],['progress','In progress'],['resolved','Resolved']].map(([k,l]) => `<div class="stat"><strong>${data[k]}</strong><span>${l}</span></div>`).join('')}</div><article class="card"><h3>Status distribution</h3><p>${Object.entries(statuses).map(([name,count]) => `${esc(name)}: ${count}`).join(' · ')}</p><h3>Reports by category</h3>${categoryRows.map(([name,count]) => `<div class="category-row"><span>${esc(name)}</span><i><b style="width:${Math.max(4,count/Math.max(data.total,1)*100)}%"></b></i><strong>${count}</strong></div>`).join('') || '<p class="caption">No reports yet.</p>'}</article><div class="admin-list">${data.complaints.map(c => `<article class="admin-row"><div><b>${esc(c.title)}</b><small>${esc(c.neighborhood)} · ${esc(c.category)}</small></div><label>Status <select class="status-select" data-id="${c.id}">${['Submitted','Under Review','In Progress','Resolved','Rejected'].map(v => `<option ${v===c.status?'selected':''}>${v}</option>`).join('')}</select></label><label>Priority <select class="priority-select" data-id="${c.id}">${['Low','Medium','High','Critical'].map(v => `<option ${v===c.priority?'selected':''}>${v}</option>`).join('')}</select></label></article>`).join('')}</div>${state.user.role==='admin'?'<h3>Residents and access</h3><div id="admin-users"></div>':''}`;
    const updateReport = async select => { try { await api(`/admin/complaints/${select.dataset.id}`, { method: 'PATCH', body: JSON.stringify({ [select.classList.contains('status-select') ? 'status' : 'priority']: select.value }) }); notify('Report updated.'); await loadAdmin(); } catch (e) { notify(e.message); } };
    document.querySelectorAll('.status-select,.priority-select').forEach(select => select.onchange = () => updateReport(select));
    if (state.user.role === 'admin') await loadAdminUsers();
  } catch (error) { $('#admin-content').innerHTML = `<p class="caption">${esc(error.message)}</p>`; }
}
async function loadAdminUsers() {
  const users = await api('/admin/users');
  $('#admin-users').innerHTML = users.map(u => `<div class="admin-row"><span>${esc(u.name)} · ${esc(u.username)} · ${esc(u.role)}<small>Status: ${u.active ? 'Active' : 'Blocked'}</small></span><button class="pill block-user" data-id="${u.id}" data-active="${u.active}">${u.active ? 'Deactivate' : 'Reactivate'}</button></div>`).join('');
  document.querySelectorAll('.block-user').forEach(button => button.onclick = async () => { const action = button.dataset.active === 'true' ? 'block' : 'unblock'; if (action === 'block' && !confirm('Deactivate this account? The user will no longer be able to sign in or perform authenticated actions.')) return; try { await api(`/admin/users/${button.dataset.id}/${action}`, { method: 'PATCH', body: '{}' }); await loadAdminUsers(); notify(action === 'block' ? 'Account deactivated.' : 'Account reactivated.'); } catch (e) { notify(e.message); } });
}

function updateAccountUi() {
  $('#account').textContent = state.user ? state.user.username : 'Sign in';
  $('#profile').classList.toggle('hidden', !state.user);
  $('#profile-link')?.remove();
  const old = $('#admin-link'); if (old) old.remove();
  if (state.user) $('#nav').insertAdjacentHTML('beforeend', '<a id="profile-link" href="#profile">Profile</a>');
  if (state.user && ['admin', 'supervisor'].includes(state.user.role)) $('#nav').insertAdjacentHTML('beforeend', '<a id="admin-link" href="#municipality-dashboard">Dashboard</a>');
}
function openAccount() { if (state.user) { if (confirm(`Signed in as ${state.user.username}. Sign out?`)) signOut(); return; } $('#account-dialog').showModal(); }
$('#account').onclick = openAccount;
$('#account-close').onclick = () => $('#account-dialog').close();
function routeFromHash() {
  const postRoute = location.hash.match(/^#post\/(\d+)$/);
  if (postRoute) {
    document.querySelectorAll('#app > section').forEach(section => section.classList.add('hidden'));
    $('#post-detail').classList.remove('hidden');
    loadPostDetail(Number(postRoute[1])).catch(error => { $('#post-detail').innerHTML = `<p class="caption">${esc(error.message)}</p><a class="text-link" href="#community">Back to community</a>`; });
  } else {
    $('#post-detail')?.classList.add('hidden');
    document.querySelectorAll('#app > section').forEach(section => section.classList.remove('hidden'));
    $('#profile').classList.toggle('hidden', !state.user);
    if (!['admin', 'supervisor'].includes(state.user?.role)) $('#municipality-dashboard').classList.add('hidden');
  }
  if (location.hash === '#login' || location.hash === '#register') {
    $('#account-dialog').showModal();
    (location.hash === '#register' ? $('#show-register') : $('#show-login')).click();
  } else if (location.hash === '#profile' && !state.user) {
    $('#account-dialog').showModal(); $('#account-message').textContent = 'Sign in to open your profile.';
  } else if (location.hash === '#municipality-dashboard' && !['admin','supervisor'].includes(state.user?.role)) {
    $('#municipality-dashboard')?.classList.add('hidden'); $('#account-dialog').showModal(); $('#account-message').textContent = 'Sign in with a supervisor or administrator account to continue.';
  }
}
async function loadPostDetail(id) {
  const post = await api(`/community/posts/${id}`);
  const title = (post.body.split(/[.!?\n]/, 1)[0] || post.body).slice(0, 90);
  const detail = $('#post-detail');
  detail.innerHTML = `<a class="text-link" href="#community">← Back to community</a><p class="eyebrow">${esc(post.neighborhood)} · ${esc(post.category)}</p><h2>${esc(title)}</h2>${postHtml(post)}`;
  renderIcons(detail);
  detail.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
}
window.addEventListener('hashchange', routeFromHash);
$('#show-register').onclick = () => { $('#login-panel').classList.add('hidden'); $('#register-panel').classList.remove('hidden'); $('#account-message').textContent = ''; };
$('#show-login').onclick = () => { $('#register-panel').classList.add('hidden'); $('#login-panel').classList.remove('hidden'); $('#account-message').textContent = ''; };
$('#login-form').onsubmit = async event => {
  event.preventDefault(); const fields = Object.fromEntries(new FormData(event.currentTarget));
  try { await api('/auth/login', { method: 'POST', body: JSON.stringify(fields) }); state.user = await api('/auth/me'); $('#account-dialog').close(); updateAccountUi(); await loadMyComplaints(); await loadAdmin(); await loadConversations(); await loadNotifications(); notify('You are signed in.'); }
  catch (error) { $('#account-message').textContent = error.message; }
};
$('#register-form').onsubmit = async event => {
  event.preventDefault(); const data = Object.fromEntries(new FormData(event.currentTarget));
  if (data.password !== data.confirm) { $('#account-message').textContent = 'Passwords do not match.'; return; }
  try { await api('/auth/register', { method: 'POST', body: JSON.stringify({ name: data.name, email: data.email, username: data.username, password: data.password, agree: Boolean(data.agree) }) }); $('#register-form').reset(); $('#show-login').click(); $('#account-message').textContent = 'Account created. Sign in to continue.'; }
  catch (error) { $('#account-message').textContent = error.message; }
};
async function signOut() { try { await api('/auth/logout', { method: 'POST' }); } catch (e) { notify(e.message); } state.user = null; state.csrf = null; state.conversationId = null; updateAccountUi(); await loadMyComplaints(); await loadAdmin(); }

async function uploadImage(file, kind) {
  if (file.size > 2 * 1024 * 1024) throw new Error('Choose an image under 2 MB.');
  if (!state.csrf) state.csrf = (await api('/auth/csrf')).csrf_token;
  const body = new FormData(); body.append('file', file);
  const response = await fetch(`${API}/uploads?kind=${kind}`, { method: 'POST', credentials: 'include', headers: { 'X-CSRF-Token': state.csrf }, body });
  const result = await response.json(); if (!response.ok) throw new Error(result.detail || 'Image upload failed.'); return result;
}
$('#avatar-file').onchange = async event => {
  const file = event.target.files[0]; if (!file) return;
  try { const result = await uploadImage(file, 'avatar'); state.user.avatar_url = result.url; $('#avatar-preview').src = API_ORIGIN + result.url; $('#avatar-preview').classList.remove('hidden'); notify('Profile picture updated.'); }
  catch (error) { notify(error.message); }
};
async function loadProfileActivity() {
  if (!state.user) return;
  const data = await api('/profile/activity');
  $('#activity-content').innerHTML = `<h4>Posts</h4>${data.posts.map(p => `<p>${esc(p.body)}</p>`).join('') || '<p class="caption">No posts yet.</p>'}<h4>Comments</h4>${data.comments.map(c => `<p>${esc(c.body)}</p>`).join('') || '<p class="caption">No comments yet.</p>'}`;
}

$('#complaint-form').onsubmit = async event => {
  event.preventDefault(); const form = event.currentTarget;
  const data = Object.fromEntries(new FormData(form)); data.neighborhood_id = Number(data.neighborhood_id); data.lat = Number(data.lat); data.lon = Number(data.lon);
  try { await api('/complaints', { method: 'POST', body: JSON.stringify(data) }); form.reset(); $('#complaint-msg').textContent = 'Report submitted. It is visible to you and authorized reviewers.'; await loadMyComplaints(); notify('Report submitted.'); }
  catch (error) { if (error.message === 'Please sign in.') { $('#account-dialog').showModal(); $('#account-message').textContent = 'Sign in or create an account to submit a report.'; } else $('#complaint-msg').textContent = error.message; }
};

$('#post-form').onsubmit = async event => {
  event.preventDefault(); const form = event.currentTarget; const data = Object.fromEntries(new FormData(form)); const image = form.elements.image.files[0];
  try { const imageUrl = image ? (await uploadImage(image, 'post')).url : null; await api('/community/posts', { method: 'POST', body: JSON.stringify({ neighborhood_id: Number(data.neighborhood_id), category: data.category, body: data.body, image_url: imageUrl }) }); form.reset(); await loadPosts(); notify('Your discussion is posted.'); }
  catch (error) { if (error.message === 'Please sign in.') $('#account-dialog').showModal(); else notify(error.message); }
};
document.addEventListener('submit', async event => {
  if (!event.target.matches('.comment-form')) return; event.preventDefault(); const form = event.target; const article = form.closest('.post');
  try { await api(`/community/posts/${form.dataset.post}/comments`, { method: 'POST', body: JSON.stringify({ body: form.elements.body.value, parent_id: Number(form.dataset.parent || 0) || null }) }); if (location.hash.startsWith('#post/')) await loadPostDetail(Number(form.dataset.post)); await loadPosts(); }
  catch (error) { if (error.message === 'Please sign in.') $('#account-dialog').showModal(); else notify(error.message); }
});
document.addEventListener('click', async event => {
  const like = event.target.closest('.like-button'); const reply = event.target.closest('.reply-button'); const removePost = event.target.closest('.delete-post'); const removeComment = event.target.closest('.delete-comment');
  if (like) { try { await api(`/community/posts/${like.dataset.id}/like`, { method: 'POST', body: '{}' }); if (location.hash.startsWith('#post/')) await loadPostDetail(Number(like.dataset.id)); await loadPosts(); } catch (e) { if (e.message === 'Please sign in.') $('#account-dialog').showModal(); else notify(e.message); } }
  if (reply) { const form = reply.closest('.post').querySelector('.comment-form'); form.dataset.parent = reply.dataset.parent; form.elements.body.focus(); }
  if (removePost && confirm('Remove this discussion and its comments?')) { try { await api(`/admin/posts/${removePost.dataset.id}`, { method: 'DELETE' }); if (location.hash.startsWith('#post/')) location.hash = '#community'; await loadPosts(); notify('Discussion removed.'); } catch (e) { notify(e.message); } }
  if (removeComment && confirm('Remove this comment and its replies?')) { try { await api(`/admin/comments/${removeComment.dataset.id}`, { method: 'DELETE' }); if (location.hash.startsWith('#post/')) await loadPostDetail(Number(location.hash.split('/')[1])); await loadPosts(); notify('Comment removed.'); } catch (e) { notify(e.message); } }
});
$('#post-search').oninput = loadPosts; $('#post-area').onchange = loadPosts; $('#post-district').onchange = loadPosts; $('#post-category').onchange = loadPosts;
function renderAreaCards(){const q=$('#area-search').value.toLocaleLowerCase(),district=$('#district-filter').value,min=Number($('#score-filter').value),dimension=$('#dimension-filter').value;$('#all-cards').innerHTML=state.areas.filter(n=>`${n.name} ${n.district}`.toLocaleLowerCase().includes(q)&&(!district||n.district===district)&&n.overall>=min&&(!dimension||n.scores[dimension]>=70)).map(scoreCard).join('')||'<p class="caption">No neighborhoods match these filters.</p>';renderIcons($('#all-cards'));}
$('#area-search').oninput=renderAreaCards;$('#district-filter').onchange=renderAreaCards;$('#score-filter').onchange=renderAreaCards;$('#dimension-filter').onchange=renderAreaCards;
$('#all-cards').addEventListener('click', event => { const button = event.target.closest('.detail-button'); if (button) loadDetail(button.dataset.id).catch(e => notify(e.message)); });
  $('#featured').addEventListener('click', event => { const button = event.target.closest('.detail-button'); if (button) loadDetail(button.dataset.id).catch(e => notify(e.message)); });
$('#facility-filter').onchange = () => loadFacilities().catch(e => notify(e.message));

async function loadNotifications() {
  if (!state.user) return; try { const rows = await api(`/notifications?language=${language}`); const unread = rows.filter(n => !n.read).length; $('#notifications').innerHTML = `<i data-lucide="bell" aria-hidden="true"></i>${unread ? ` ${unread}` : ''}`; renderIcons($('#notifications')); $('#notification-list').innerHTML = rows.length ? rows.map(n => `<article class="notification-row"><a href="${n.target === 'community' ? '#community' : '#complaints'}">${esc(n.text)}</a>${n.read ? `<span>${tr('Read')}</span>` : `<button class="text-button mark-notification" data-id="${n.id}">${tr('Mark read')}</button>`}</article>`).join('') : `<p class="caption">${tr('You are all caught up.')}</p>`; } catch (e) { notify(e.message); }
}
$('#notifications').onclick = async () => { if (!state.user) { $('#account-dialog').showModal(); return; } await loadNotifications(); $('#notifications-dialog').showModal(); };
$('#notification-list').addEventListener('click', async event => {
  const mark = event.target.closest('.mark-notification'); if (!mark) return;
  try { await api(`/notifications/${mark.dataset.id}/read`, { method: 'POST', body: '{}' }); await loadNotifications(); } catch (error) { notify(error.message); }
});
const readAllButton = document.createElement('button');
readAllButton.id = 'notifications-read-all'; readAllButton.className = 'text-button'; readAllButton.textContent = 'Mark all as read';
$('#notifications-dialog').insertBefore(readAllButton, $('#notifications-close'));
readAllButton.onclick = async () => { try { await api('/notifications/read', { method: 'POST', body: '{}' }); await loadNotifications(); } catch (error) { notify(error.message); } };
$('#notifications-close').onclick = () => $('#notifications-dialog').close();
if (localStorage.assistantGreetingDismissed) $('#assistant-greeting').classList.add('hidden');
$('#dismiss-greeting').onclick = () => { localStorage.assistantGreetingDismissed = '1'; $('#assistant-greeting').classList.add('hidden'); };

async function loadConversations() {
  if (!state.user) return; const rows = await api('/assistant/conversations');
  $('#conversation-list').innerHTML = rows.map(c => `<button class="conversation-button" data-id="${c.id}">${esc(c.title)}</button>`).join('') || '<p class="caption">Your conversations will appear here.</p>';
  document.querySelectorAll('.conversation-button').forEach(button => button.onclick = () => openConversation(button.dataset.id));
}
async function openConversation(id) { const data = await api(`/assistant/conversations/${id}?language=${language}`); state.conversationId = data.id; $('#messages').innerHTML = ''; data.messages.forEach(m => addMessage(m.content, m.role === 'user' ? 'human' : 'bot')); $('#chat').classList.remove('hidden'); }
$('#new-conversation').onclick = async () => { state.conversationId = null; $('#messages').innerHTML = `<div class="bubble bot">${tr('Ask about neighborhoods, scores, facilities, or local issues.')}</div>`; if (state.user) { const c = await api('/assistant/conversations', { method: 'POST', body: '{}' }); state.conversationId = c.id; await loadConversations(); } };
function addMessage(text, kind) { const element = document.createElement('div'); element.className = `bubble ${kind}`; element.textContent = text; $('#messages').append(element); element.scrollIntoView({ block: 'end' }); return element; }
function makeDraggable(button) {
  let start = null;
  button.addEventListener('pointerdown', event => {
    start = { x: event.clientX, y: event.clientY, left: button.offsetLeft, top: button.offsetTop };
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointermove', event => {
    if (!start || !(event.buttons & 1)) return;
    const dx = event.clientX - start.x, dy = event.clientY - start.y;
    if (Math.abs(dx) + Math.abs(dy) > 8) state.drag = true;
    if (state.drag) { button.style.left = `${start.left + dx}px`; button.style.top = `${start.top + dy}px`; button.style.right = 'auto'; button.style.bottom = 'auto'; }
  });
  button.addEventListener('pointerup', () => {
    if (state.drag) { try { localStorage.assistantPosition = JSON.stringify({ left: button.offsetLeft, top: button.offsetTop }); } catch {} setTimeout(() => { state.drag = null; }, 250); }
    start = null;
  });
  try {
    const position = JSON.parse(localStorage.assistantPosition || 'null');
    if (position && Number.isFinite(position.left) && Number.isFinite(position.top)) { button.style.left = `${position.left}px`; button.style.top = `${position.top}px`; button.style.right = 'auto'; button.style.bottom = 'auto'; }
  } catch { localStorage.removeItem('assistantPosition'); }
  button.addEventListener('click', event => { if (state.drag) { event.preventDefault(); event.stopImmediatePropagation(); } });
}
makeDraggable($('#assistant-launch'));
$('#assistant-launch').onclick = () => { if (state.drag) return; $('#chat').classList.toggle('hidden'); if (!$('#chat').classList.contains('hidden')) $('#question').focus(); };
$('#close-chat').onclick = () => $('#chat').classList.add('hidden');
$('#ask').onsubmit = async event => {
  event.preventDefault(); const input = $('#question'); const question = input.value.trim(); if (!question) return; addMessage(question, 'human'); input.value = '';
  const thinking = addMessage(language === 'tr' ? 'Düşünüyor…' : 'Thinking…', 'bot');
  try { const result = await api('/assistant', { method: 'POST', body: JSON.stringify({ question, conversation_id: state.conversationId, language }) }); thinking.textContent = result.answer; if (result.conversation_id) { state.conversationId = result.conversation_id; if (state.user) await loadConversations(); } }
  catch (error) { thinking.textContent = error.message; }
};

async function load() {
  try {
    [state.areas, state.reports, state.facilities] = await Promise.all([api('/neighborhoods'), api('/map/reports'), api('/facilities')]);
    populateMapCategories();
    statCards(await api('/stats'));
    $('#featured').innerHTML = state.areas.slice(0, 3).map(scoreCard).join(''); $('#all-cards').innerHTML = state.areas.map(scoreCard).join(''); renderIcons(); [...new Set(state.areas.map(n=>n.district))].forEach(d=>$('#district-filter').insertAdjacentHTML('beforeend',`<option>${esc(d)}</option>`));
    const options = state.areas.map(n => `<option value="${n.id}">${esc(n.name)} · ${esc(n.district)}</option>`).join('');
    [...new Set(state.areas.map(n => n.district))].forEach(d => $('#post-district').insertAdjacentHTML('beforeend', `<option>${esc(d)}</option>`));
    $('#complaint-form [name=neighborhood_id]').innerHTML = options; $('#post-form [name=neighborhood_id]').innerHTML = options; $('#post-area').insertAdjacentHTML('beforeend', options);
    initMap(); startHeroCarousel(); await Promise.all([loadPosts(), loadFacilities(), loadChart()]);
    $('#today').insertAdjacentHTML('afterend', '');
    const date = new Date(); $('#today').insertAdjacentHTML('afterend', `<span class="hero-quote">“The neighborhood is where the ordinary becomes shared.”</span>`);
    try { state.user = await api('/auth/me'); const profile = $('#profile-form'); profile.elements.name.value = state.user.name; profile.elements.bio.value = state.user.bio || ''; profile.elements.public.checked = state.user.public; if(state.user.avatar_url){$('#avatar-preview').src=API_ORIGIN+state.user.avatar_url;$('#avatar-preview').classList.remove('hidden')} updateAccountUi(); await Promise.all([loadMyComplaints(), loadAdmin(), loadConversations(), loadNotifications(), loadProfileActivity()]); } catch { updateAccountUi(); }
    $('#admin-link')?.addEventListener('click', () => loadAdmin());
    routeFromHash();
  } catch (error) { $('#featured').innerHTML = `<article class="card">Could not load the neighborhood data. Start the backend using the README instructions.<p>${esc(error.message)}</p></article>`; }
}


function showIntro() {
  if (sessionStorage.getItem('intro-seen') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  sessionStorage.setItem('intro-seen', '1');
  const intro = document.createElement('div'); intro.className = 'intro';
  intro.innerHTML = '<div class="intro-lines"></div><div class="intro-title">Neighborhoodly<span>.</span></div><button class="intro-skip">Skip</button>';
  document.body.append(intro);
  const close = () => { intro.classList.add('intro-out'); setTimeout(() => intro.remove(), 500); };
  $('.intro-skip', intro).onclick = close;
  setTimeout(close, 2800);
}

routeFromHash(); document.documentElement.dataset.languageReady = 'true'; showIntro(); load();
