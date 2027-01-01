# Per-language YouTube title, description (with chapter timestamps) and tags for the Titanic v2 audio tracks.
import json, sys
T = json.load(open(sys.argv[1])); OUT = sys.argv[2]
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
offs = [o for o, _ in T['chapters']]
CH = {
 'English': ['Cold open', 'The Ship of Dreams', 'A Floating Palace', 'The Passengers', 'The Maiden Voyage', 'The Warnings', 'The Iceberg', 'The Water Comes In', 'The Lifeboats', 'The Call for Help', 'The Last Moments on Deck', 'The Ship Breaks', 'The Freezing Water', 'The Rescue', 'The Heroes of That Night', 'The Inquiries and the Lesson', 'Little-Known Facts', 'The Wreck'],
 'Arabic': ['البداية', 'سفينة الأحلام', 'قصر عائم', 'الركاب', 'الرحلة الأولى', 'التحذيرات', 'الجبل الجليدي', 'تدفق المياه', 'قوارب النجاة', 'نداء الاستغاثة', 'اللحظات الأخيرة على السطح', 'انشطار السفينة', 'المياه المتجمدة', 'الإنقاذ', 'أبطال تلك الليلة', 'التحقيقات والدرس', 'حقائق غير معروفة', 'الحطام'],
 'Tamil': ['தொடக்கம்', 'கனவுகளின் கப்பல்', 'மிதக்கும் அரண்மனை', 'பயணிகள்', 'முதல் பயணம்', 'எச்சரிக்கைகள்', 'பனிப்பாறை', 'உள்ளே புகும் நீர்', 'உயிர்காப்புப் படகுகள்', 'உதவிக்கான அழைப்பு', 'தளத்தில் கடைசி நிமிடங்கள்', 'கப்பல் உடைகிறது', 'உறைந்த நீர்', 'மீட்பு', 'அந்த இரவின் நாயகர்கள்', 'விசாரணைகளும் பாடமும்', 'அதிகம் அறியப்படாத உண்மைகள்', 'சிதைவுகள்'],
 'Spanish': ['Inicio', 'El barco de los sueños', 'Un palacio flotante', 'Los pasajeros', 'El viaje inaugural', 'Las advertencias', 'El iceberg', 'Entra el agua', 'Los botes salvavidas', 'La llamada de auxilio', 'Los últimos momentos en cubierta', 'El barco se parte', 'El agua helada', 'El rescate', 'Los héroes de aquella noche', 'Las investigaciones y la lección', 'Datos poco conocidos', 'El naufragio'],
}
L = {
 'English': dict(
  title='Titanic: The Full Story of That Night | Full Documentary (1912)',
  desc='''On the night of 14 April 1912 the RMS Titanic, the largest ship in the world, struck an iceberg in the North Atlantic on her maiden voyage. Two hours and forty minutes later she was gone, and more than 1,500 people died.

This 20-minute documentary tells the whole story: how the "practically unsinkable" ship was built in Belfast, life in first and third class, the ignored ice warnings, the half-empty lifeboats, the band that kept playing, the SOS and the Carpathia, the heroes of that night, little-known facts, and the wreck found in 1985.

With animated maps and infographics: the ship's size, the route, the lifeboats, the 16 compartments, the timeline, and who survived.

A cinematic historical reconstruction (CGI). Audio tracks: Hindi (original), English, Arabic, Tamil and Spanish.''',
  tags='titanic, titanic documentary, titanic full story, titanic 1912, rms titanic, how titanic sank, titanic sinking, titanic iceberg, titanic wreck, titanic history, titanic facts, unsinkable ship, history documentary, carpathia, titanic lifeboats',
  hashtags='#Titanic #Titanic1912 #Documentary #History #RMSTitanic'),
 'Arabic': dict(
  title='تايتانيك: القصة الكاملة لتلك الليلة | فيلم وثائقي كامل (1912)',
  desc='''في ليلة 14 أبريل 1912، اصطدمت تايتانيك، أكبر سفينة في العالم، بجبل جليدي في شمال المحيط الأطلسي خلال رحلتها الأولى. وبعد ساعتين وأربعين دقيقة غرقت، ومات أكثر من 1,500 شخص.

يروي هذا الفيلم الوثائقي (20 دقيقة) القصة كاملة: بناء السفينة "التي لا تغرق" في بلفاست، والحياة في الدرجة الأولى والثالثة، وتحذيرات الجليد المهملة، وقوارب النجاة شبه الفارغة، والفرقة التي واصلت العزف، ونداء الاستغاثة والسفينة كارباثيا، وأبطال تلك الليلة، وحقائق غير معروفة، والحطام الذي اكتُشف عام 1985.

مع خرائط ورسوم بيانية متحركة: حجم السفينة، والمسار، وقوارب النجاة، والمقصورات الست عشرة، والجدول الزمني، ومن نجا.

إعادة تمثيل تاريخية سينمائية (CGI). المسارات الصوتية: الهندية (الأصلية)، والإنجليزية، والعربية، والتاميلية، والإسبانية.''',
  tags='تايتانيك, فيلم وثائقي تايتانيك, قصة تايتانيك, غرق تايتانيك, تايتانيك 1912, حطام تايتانيك, وثائقي تاريخي, titanic, titanic arabic, titanic documentary',
  hashtags='#تايتانيك #وثائقي #تاريخ #Titanic'),
 'Tamil': dict(
  title='டைட்டானிக்: அந்த இரவின் முழு கதை | முழு ஆவணப்படம் (1912)',
  desc='''1912 ஏப்ரல் 14 இரவு, உலகின் மிகப்பெரிய கப்பலான டைட்டானிக், தனது முதல் பயணத்தில் வட அட்லாண்டிக் கடலில் ஒரு பனிப்பாறையில் மோதியது. இரண்டு மணி நாற்பது நிமிடங்களில் அது மூழ்கியது; 1,500-க்கும் மேற்பட்டோர் உயிரிழந்தனர்.

இந்த 20 நிமிட ஆவணப்படம் முழு கதையையும் சொல்கிறது: "மூழ்காத கப்பல்" பெல்ஃபாஸ்டில் கட்டப்பட்டது, முதல் மற்றும் மூன்றாம் வகுப்பு வாழ்க்கை, புறக்கணிக்கப்பட்ட பனி எச்சரிக்கைகள், பாதி காலியான உயிர்காப்புப் படகுகள், இசைத்துக்கொண்டே இருந்த இசைக்குழு, SOS அழைப்பு மற்றும் கார்பதியா, அந்த இரவின் நாயகர்கள், அதிகம் அறியப்படாத உண்மைகள், 1985-ல் கண்டுபிடிக்கப்பட்ட சிதைவுகள்.

அனிமேஷன் வரைபடங்கள் மற்றும் விளக்கப்படங்களுடன்: கப்பலின் அளவு, பயணப் பாதை, படகுகள், 16 அறைகள், காலவரிசை, யார் உயிர் பிழைத்தனர்.

சினிமா பாணி வரலாற்று மறுஉருவாக்கம் (CGI). ஆடியோ டிராக்குகள்: இந்தி (அசல்), ஆங்கிலம், அரபு, தமிழ், ஸ்பானிஷ்.

Tamil voice: Piper "ta_IN-google-medium", trained on the Google Tamil speech dataset (CC BY-SA 4.0).''',
  tags='டைட்டானிக், டைட்டானிக் கதை, டைட்டானிக் ஆவணப்படம், டைட்டானிக் தமிழ், titanic tamil, titanic story in tamil, titanic documentary tamil, titanic 1912, history in tamil',
  hashtags='#டைட்டானிக் #Titanic #TitanicTamil #History'),
 'Spanish': dict(
  title='Titanic: La historia completa de aquella noche | Documental completo (1912)',
  desc='''La noche del 14 de abril de 1912, el RMS Titanic, el barco más grande del mundo, chocó contra un iceberg en el Atlántico Norte durante su viaje inaugural. Dos horas y cuarenta minutos después se hundió, y murieron más de 1.500 personas.

Este documental de 20 minutos cuenta toda la historia: la construcción del barco "prácticamente insumergible" en Belfast, la vida en primera y tercera clase, las advertencias de hielo ignoradas, los botes salvavidas medio vacíos, la orquesta que siguió tocando, el SOS y el Carpathia, los héroes de aquella noche, datos poco conocidos y el naufragio descubierto en 1985.

Con mapas e infografías animadas: el tamaño del barco, la ruta, los botes, los 16 compartimentos, la cronología y quién sobrevivió.

Una reconstrucción histórica cinematográfica (CGI). Pistas de audio: hindi (original), inglés, árabe, tamil y español.''',
  tags='titanic, titanic documental, titanic historia real, hundimiento del titanic, titanic 1912, rms titanic, titanic iceberg, naufragio del titanic, documental de historia, titanic en español',
  hashtags='#Titanic #Documental #Historia #Titanic1912'),
}
NOTE = {'English': 'YouTube Studio > Languages > Add language: English > Title & description: paste the title and description above. Dub: Add > upload Titanic-English-Dub.wav. Subtitles: Titanic-Subtitles-English.srt. Thumbnail: Titanic-Thumbnail-English.jpg (language thumbnails, where available).',
        'Arabic': 'YouTube Studio > Languages > Add language: Arabic > Title & description: paste the title and description above. Dub: Add > upload Titanic-Arabic-Dub.wav. Subtitles: Titanic-Subtitles-Arabic.srt. Thumbnail: Titanic-Thumbnail-Arabic.jpg (language thumbnails, where available).',
        'Tamil': 'YouTube Studio > Languages > Add language: Tamil > Title & description: paste the title and description above. Dub: Add > upload Titanic-Tamil-Dub.wav. Subtitles: Titanic-Subtitles-Tamil.srt. Thumbnail: Titanic-Thumbnail-Tamil.jpg (language thumbnails, where available).',
        'Spanish': 'YouTube Studio > Languages > Add language: Spanish > Title & description: paste the title and description above. Dub: Add > upload Titanic-Spanish-Dub.wav. Subtitles: Titanic-Subtitles-Spanish.srt. Thumbnail: Titanic-Thumbnail-Spanish.jpg (language thumbnails, where available).'}
for lang, d in L.items():
    ch = '\n'.join(f'{mmss(o)} {n}' for o, n in zip(offs, CH[lang]))
    txt = f"TITLE\n-----\n{d['title']}\n\n\nDESCRIPTION\n-----------\n{d['desc']}\n\n{ch}\n\n{d['hashtags']}\n\n\nTAGS\n----\n{d['tags']}\n\n\nHOW TO ADD THIS LANGUAGE\n------------------------\n{NOTE[lang]}\n"
    open(f'{OUT}/{lang}/Titanic-{lang}-Title-Description.txt', 'w').write(txt)
    print(lang, len(d['title']))
