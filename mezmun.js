// Səhifənin ilkin məzmunu. Kart sahibi kodla dəyişəndə yeni məzmun serverdən gəlir və bunu əvəz edir.
const MEZMUN={
foto:'img/tamerlan.webp',ad:'Tamerlan',soyad:'Nəsrullayev',status:'İşdə',sirket:'VOT Agency',vezife:'Qurucu',reng:'#5b2ee5',
rol:'VOT Agency-nin qurucusu. Marketoloq, İT biznes analitik, full-stack developer.',
telefon:'+994705448001',whatsapp:'+994705448001',wa_mesaj:'Salam, Tamerlan! Vizit kartınızdan yazıram.',email:'bytamerlannesrullayev@gmail.com',
instagram:'https://www.instagram.com/nsrtamerlan',tiktok:'https://www.tiktok.com/@nsertame',linkedin:'https://www.linkedin.com/in/tamerlan-nesrullayev-7a6707351/',sayt:'https://www.votagency.info.az/',vot_ig:'https://www.instagram.com/votmediagroup',unvan:'Bakı və Şəki, Azərbaycan',
bas:'Biznesin necə işlədiyinə baxıram, vaxtın və pulun harada itdiyini tapıram. Sonra komandamla onu düzəldən sistemi qururuq.',
haq:`Sahibkarlığa 18 yaşımda başladım. İlk biznesimi qurdum, qısa vaxtda 2 filiala çatdırdım. Sonra öz e-ticarət startapımı açdım. O tutmadı, amma ən vacib dərsi verdi: əvvəl tələbi yoxla, ilk gündən ölç.

İndi Bakıda VOT Agency-ni idarə edirəm. 2026-cı ildə Şəkidə də sosial media komandamı qurdum.

Bu yolda təkcə çəkiliş və kontent yazmaqla qalmadım. Marketinqi öyrəndim, İT biznes analitikaya və full-stack proqramlaşdırmaya keçdim. Ona görə sahibkarla danışanda işin hamısını görürəm: reklamı da, satışı da, arxada işləyən sistemi də.`,
reqem:[{n:'20',y:'layihə'},{n:'3 il',y:'təcrübə'},{n:'2',y:'şəhərdə komanda'}],
h_bac:'Nə bacarıram',
bac:[
{ad:'Marketoloq',metn:'Kimə satdığınızı tapıram, təklifi və mətni ona görə qururam. Reklamı nəticəsinə baxıb düzəldirəm.',teq:'SMM strategiyası, Meta Ads, satış mətni, hədəf kütlə'},
{ad:'İT biznes analitik',metn:'Sahibkarın dediyini proqramçının başa düşdüyü tapşırığa çevirirəm. Əvvəl prosesi çıxarıram, sonra həll seçirəm.',teq:'Tələblər, user story, BPMN, UML, Scrum, Jira'},
{ad:'Full-stack developer',metn:'Sayt, panel və tətbiq qururam: görünən tərəfi də, bazanı və serveri də.',teq:'React, TypeScript, C#/.NET, Python, SQL, Supabase, Git'},
{ad:'AI sistemlər',metn:'Hər gün təkrarlanan işi AI-yə verirəm: cavab yazmaq, məlumat yığmaq, hesabat hazırlamaq, video montaj etmək.',teq:'Claude Code, AI agentlər, MCP, Gemini API, n8n, Make'},
{ad:'Çəkiliş və kontent',metn:'Ssenarini yazıram, çəkirəm, montaj edirəm. Podkast, Reels, reklam çarxı, tanıtım filmi.',teq:'Lumix G7, DJI, DaVinci Resolve, CapCut, Premiere Pro'}],
h_sis:'Qurduğum sistemlər',
sis:[
{ad:'AI Resepşn',once:'Müştəri gecə 23:00-da yazır. Kim cavab verəcək?',sonra:'Sistem mesaja və zəngə cavab verir, sualı izah edir, rezervasiyanı götürür.'},
{ad:'CRM',once:'Müraciətlər Instagram-da, WhatsApp-da itib gedir.',sonra:'Hamısı bir paneldə toplanır. Hər satışın hansı mərhələdə olduğu görünür.'},
{ad:'ERP',once:'Satış, anbar və maliyyə ayrı-ayrı dəftərlərdədir.',sonra:'Satış olan kimi anbar və kassa özü yenilənir. Bütün şöbələr bir ekrandadır.'},
{ad:'Dashboard',once:'Bu ay nə qədər qazandıq, hansı kanal işləyir?',sonra:'Satış, gəlir və sayt trafiki canlı qrafiklərdə, bir ekranda.'},
{ad:'Restoran üçün QR menyu',once:'Qonaq ofisiant gözləyir.',sonra:'Masadakı kodu oxudur, yeməyi seçir, sifariş birbaşa mətbəxə düşür.'},
{ad:'Klinika sistemi',once:'Pasiyent növbə və analiz cavabı üçün zəng vurur.',sonra:'Boş saatı özü seçir, xatırlatma alır. Nəticə hazır olanda WhatsApp-ına gedir.'},
{ad:'Təhvil',once:'Zavodda növbə dəyişir, vacib söz unudulur.',sonra:'İşçi 30 saniyə danışır, AI unudulanı soruşur və imzalı PDF hazırlayır.'},
{ad:'Kadr yetişdirmə sistemi',once:'Usta gedir, biliyi də özü ilə aparır.',sonra:'Usta işi telefona çəkir, AI ondan təlimat düzəldir, yeni işçi onunla öyrənir. Sınaq mərhələsindədir.'}],
h_vid:'AI videolar',vid_metn:'Müştərilərimiz və VOT üçün hazırladığım karikatura, 3D və realistik çarxlar.',vid_link:'',
vid:[
{ad:'Talant Tədris Mərkəzi',nov:'Tibb kursu, karikatura',sekil:'v/talant.jpg',link:'v/talant.mp4'},
{ad:'VOT: Güzgü',nov:'3D animasiya',sekil:'v/guzgu.jpg',link:'v/guzgu.mp4'},
{ad:'KOLYA',nov:'Zinət brendi, reklam animasiyası',sekil:'v/kolya.jpg',link:'v/kolya.mp4'},
{ad:'VOT: Saxta Baba, 1931',nov:'Realistik AI video',sekil:'v/baba.jpg',link:'v/baba.mp4'},
{ad:'Codementor',nov:'Proqramlaşdırma kursu, karikatura',sekil:'v/codementor.jpg',link:'v/codementor.mp4'},
{ad:'VOT: Müştərilər sizi tapsın',nov:'Çəkilmiş animasiya',sekil:'v/doodle.jpg',link:'v/doodle.mp4'}],
h_vot:'VOT Agency',vot_metn:'A-dan Z-yə rəqəmsal agentlik. Çəkirik, sistemi qururuq, müştərini gətiririk. Hamısını bir komanda görür.',
xid:[{ad:'Sayt və onlayn mağaza',metn:'Sürətli, telefonda rahat, Google-da tapılan.'},{ad:'AI və avtomatlaşdırma',metn:'Mesaja və zəngə cavab, təkrar işlər öz-özünə.'},{ad:'CRM və ERP',metn:'Müştəri, satış, anbar və maliyyə bir ekranda.'},{ad:'Video və dizayn',metn:'Ssenari, çəkiliş, montaj, loqo və brend.'},{ad:'SMM və target reklam',metn:'Strategiya, Reels, səhifənin idarəsi, reklam.'},{ad:'VOT Academy',metn:'Yeni kadrlar yetişdiririk.'}],
h_is:'İşlər',h_saytlar:'Yığdığımız saytlar',h_git:'GitHub-da açıq işlərim',h_mus:'Bizimlə işləyən şirkətlər',
saytlar:[{ad:'Samor.az',metn:'Suşi restoranı, onlayn sifariş',link:'https://www.samor.az'},{ad:'Saner Plaza',metn:'Biznes mərkəzinin saytı',link:'https://www.sanerplaza.com'},{ad:'Nexus Mind',metn:'Onlayn psixoloq platforması',link:'https://www.nexusmind.az'},{ad:'Formachi',metn:'Futbol formaları mağazası',link:'https://formachi.com'},{ad:'Decoria',metn:'Dekor və interyer mağazası',link:'https://decoria.az'},{ad:'Güllərim',metn:'Gül və bitki mağazası',link:'https://gullerim.az'}],
git:[{ad:'Claude zehin xəritəsi',metn:'Uzun cavabı klikləyə bildiyiniz xəritəyə çevirən skill',link:'https://github.com/nsrullayevtamerlan29-debug/claude-zehin-xeritesi'},{ad:'Claude skill təmizliyi',metn:'Lazımsız skill-ləri təmizləyən Azərbaycanca təlimat',link:'https://github.com/nsrullayevtamerlan29-debug/claude-skill-temizliyi'},{ad:'CRM sistemlərinin analizi',metn:'Müqayisə matrisi və vizuallar',link:'https://github.com/nsrullayevtamerlan29-debug/crm-sistemleri-analiz'},{ad:'ERP sistemlərinin analizi',metn:'Müqayisə matrisi və vizuallar',link:'https://github.com/nsrullayevtamerlan29-debug/erp-sistemleri-analiz'}],
su_ad:'Öz AI startapım',su_metn:'Süni intellektlə işləyən öz məhsulumu qururam. Beta versiyası hazırdır, təfərrüatını hələlik açıqlamıram.',
musteri:'Monc Group, Samor.az, Saner Plaza, Nexus Mind, Meloria Travel, Karagöz Cafe, Formachi, Baloğlan Şadlıq Sarayı, Talant Tədris Mərkəzi, KOLYA, Decoria, Güllərim, Wood Glow, Fosfor Lüstürlər, Hoxmed, Sika Holding, Sibtal, Wave Solutions',
h_yol:'Təhsil və təcrübə',
yol:[{vaxt:'İndi',ad:'VOT Agency, qurucu və rəhbər',metn:'Müştəri görüşləri, biznes analizi, Bakı və Şəki komandaları.'},{vaxt:'2026, davam edir',ad:'Div Academy, İT biznes analitika',metn:'Scrum, tələblərin toplanması, BPMN, UML, Jira, SQL.'},{vaxt:'2026, davam edir',ad:'ELLIN MMC, full-stack proqramlaşdırma',metn:'JavaScript, React, C#/.NET, REST API, SQL.'},{vaxt:'2025-ci ildən',ad:'Videoqraf və kontent yaradıcısı',metn:'Podkast, YouTube, Reels, TikTok və startaplar üçün tanıtım.'},{vaxt:'2022–2025',ad:'Şəki Dövlət Texniki Kolleci',metn:'Nəqliyyat vasitələrinin texniki istismarı.'}],
dil:'Azərbaycan (ana dili), türk (B2), ingilis (A2), rus (A1)',
h_son:'Gəlin danışaq',son_metn:'İşinizdə nə ilişir, onu yazın. Hansı sistemin lazım olduğunu, hansının artıq olduğunu açıq deyəcəyəm.'
};
// Yeni adamın kartı (?id=2, ?id=3 …) bu boş şablonla başlayır. Doldurulmayan bölmə səhifədə görünmür.
const BOS={foto:'',ad:'',soyad:'',status:'Əlaqəyə açığam',sirket:'',vezife:'',reng:'#5b2ee5',rol:'',telefon:'',whatsapp:'',wa_mesaj:'Salam! Vizit kartınızdan yazıram.',email:'',instagram:'',tiktok:'',linkedin:'',sayt:'',vot_ig:'',unvan:'',bas:'',haq:'',reqem:[],h_bac:'Nə bacarıram',bac:[],h_sis:'Necə kömək edirəm',sis:[],h_vid:'Videolar',vid_metn:'',vid_link:'',vid:[],h_vot:'Şirkətim',vot_metn:'',xid:[],h_is:'İşlər',h_saytlar:'Layihələr',saytlar:[],h_git:'Linklər',git:[],su_ad:'',su_metn:'',h_mus:'Müştərilər',musteri:'',h_yol:'Təhsil və təcrübə',yol:[],dil:'',h_son:'Gəlin danışaq',son_metn:''};
// Redaktə forması: [bölmə adı, [[açar, növ, yazı, siyahı sahələri]]]. Növlər: t mətn, a uzun mətn, c rəng, f şəkil, l siyahı
const FORMA=[
['Şəkil və ad',[['foto','f','Şəkil'],['ad','t','Ad'],['soyad','t','Soyad'],['sirket','t','Şirkət'],['vezife','t','Vəzifə'],['status','t','Status'],['rol','a','Kiməm (qısa)'],['reng','c','Əsas rəng']]],
['Əlaqə',[['telefon','t','Telefon'],['whatsapp','t','WhatsApp'],['wa_mesaj','a','WhatsApp-da hazır mesaj'],['email','t','E-poçt'],['instagram','t','Instagram linki'],['tiktok','t','TikTok linki'],['linkedin','t','LinkedIn linki'],['sayt','t','Sayt linki'],['vot_ig','t','Şirkətin Instagram linki'],['unvan','t','Şəhər']]],
['Haqqımda',[['bas','a','Əsas cümlə'],['haq','a','Haqqımda (abzaslar arasında boş sətir)'],['reqem','l','Rəqəmlər',[['n','t','Rəqəm'],['y','t','Yazı']]]]],
['Bacarıqlar',[['h_bac','t','Başlıq'],['bac','l','Bacarıq',[['ad','t','Ad'],['metn','a','İzah'],['teq','a','Alətlər (vergüllə)']]]]],
['Sistemlər (problem və həll)',[['h_sis','t','Başlıq'],['sis','l','Sistem',[['ad','t','Ad'],['once','a','Problem'],['sonra','a','Həll']]]]],
['Videolar',[['h_vid','t','Başlıq'],['vid_metn','a','İzah'],['vid_link','t','Bütün videolar linki'],['vid','l','Video',[['ad','t','Ad'],['nov','t','Növ'],['sekil','f','Qabıq şəkli'],['link','t','Video linki (Instagram, TikTok, YouTube)']]]]],
['Şirkət',[['h_vot','t','Başlıq'],['vot_metn','a','İzah'],['xid','l','Xidmət',[['ad','t','Ad'],['metn','a','İzah']]]]],
['İşlər',[['h_is','t','Başlıq'],['h_saytlar','t','Birinci siyahının başlığı'],['saytlar','l','Layihə',[['ad','t','Ad'],['metn','t','İzah'],['link','t','Link']]],['h_git','t','İkinci siyahının başlığı'],['git','l','Link',[['ad','t','Ad'],['metn','t','İzah'],['link','t','Link']]],['su_ad','t','Seçilən layihənin adı'],['su_metn','a','Seçilən layihənin izahı'],['h_mus','t','Müştərilər başlığı'],['musteri','a','Müştərilər']]],
['Təhsil və təcrübə',[['h_yol','t','Başlıq'],['yol','l','Sətir',[['vaxt','t','Vaxt'],['ad','t','Ad'],['metn','a','İzah']]],['dil','a','Dillər']]],
['Son hissə',[['h_son','t','Başlıq'],['son_metn','a','Mətn']]]
];
