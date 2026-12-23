# Per-language YouTube title, description (with chapter timestamps) and tags for the Krakatoa audio tracks.
import json, sys
T = json.load(open(sys.argv[1])); OUT = sys.argv[2]
mmss = lambda x: f'{int(x // 60)}:{int(x % 60):02d}'
offs = [o for o, _ in T['chapters']]; M = round(T['total'] / 60)
CH = {
 'English': ['Cold open', 'On the Ring of Fire', 'The Sleeping Mountain', 'The First Knock', 'A Summer of Warnings', 'Sunday, 26 August', 'The Night of Terror', 'The Morning Explosions', '10:02 - The Loudest Sound', 'Seven Times Around the World', 'The Giant Waves', 'Fire Across the Sea', 'Darkness at Noon', 'The Island That Vanished', 'Counting the Cost', 'The Red Skies', 'The First Global News', 'The Child of Krakatoa'],
 'Arabic': ['البداية', 'على حلقة النار', 'الجبل النائم', 'الطرقة الأولى', 'صيف التحذيرات', 'الأحد 26 أغسطس', 'ليلة الرعب', 'انفجارات الصباح', '10:02 - أعلى صوت', 'سبع مرات حول العالم', 'الأمواج العملاقة', 'نار فوق البحر', 'ظلام في الظهيرة', 'الجزيرة التي اختفت', 'حصيلة الكارثة', 'السماء الحمراء', 'أول خبر عالمي', 'ابن كراكاتوا'],
 'Tamil': ['தொடக்கம்', 'நெருப்பு வளையத்தில்', 'தூங்கும் மலை', 'முதல் தட்டல்', 'எச்சரிக்கைகளின் கோடை', 'ஞாயிறு, ஆகஸ்ட் 26', 'பயங்கர இரவு', 'காலை வெடிப்புகள்', '10:02 - மிகப் பெரிய சத்தம்', 'உலகை ஏழு முறை சுற்றி', 'பெரும் அலைகள்', 'கடல் மேல் நெருப்பு', 'நண்பகலில் இருள்', 'மறைந்த தீவு', 'இழப்பின் கணக்கு', 'சிவந்த வானம்', 'முதல் உலகச் செய்தி', 'கிரகட்டோவாவின் குழந்தை'],
 'Spanish': ['Inicio', 'En el Cinturón de Fuego', 'La montaña dormida', 'El primer aviso', 'Un verano de advertencias', 'Domingo, 26 de agosto', 'La noche del terror', 'Las explosiones de la mañana', '10:02 - El sonido más fuerte', 'Siete vueltas al mundo', 'Las olas gigantes', 'Fuego sobre el mar', 'Oscuridad al mediodía', 'La isla que desapareció', 'El balance de la tragedia', 'Los cielos rojos', 'La primera noticia global', 'El hijo de Krakatoa'],
}
L = {
 'English': dict(
  title='Krakatoa 1883: The Loudest Sound in History | Full Documentary',
  desc=f'''On 27 August 1883 the volcanic island of Krakatoa, between Java and Sumatra, tore itself apart. The blast was heard 4,800 km away, its pressure wave circled the Earth seven times, tsunamis more than 30 metres high wiped out the coastal towns, and more than 36,000 people died.

This {M}-minute documentary tells the whole story: the "sleeping" mountain, the tourists who climbed the crater in May, the night of terror and St Elmo's fire, the 10:02 explosion, the giant waves and the gunboat carried 3 km inland, fire across the sea, darkness at noon, the island that vanished, the red skies over the world, the first global news story, and Anak Krakatau, the child of Krakatoa.

With animated maps and infographics: the Sunda Strait, the timeline, how far the sound travelled, the pressure wave, the size of the waves, and the island before and after.

A cinematic historical reconstruction (CGI). Audio tracks: Hindi (original), English, Arabic, Tamil and Spanish.''',
  tags='krakatoa, krakatoa 1883, krakatoa eruption, krakatoa documentary, loudest sound in history, krakatoa volcano, anak krakatau, volcano documentary, tsunami 1883, sunda strait, indonesia volcano, history documentary, natural disasters',
  hashtags='#Krakatoa #Volcano #Documentary #History #Krakatoa1883'),
 'Arabic': dict(
  title='كراكاتوا 1883: أعلى صوت في التاريخ | فيلم وثائقي كامل',
  desc=f'''في 27 أغسطس 1883، انفجرت جزيرة كراكاتوا البركانية بين جاوة وسومطرة. سُمع الانفجار على بعد 4,800 كيلومتر، ودارت موجة الضغط حول الأرض سبع مرات، ومحت أمواج تسونامي أعلى من 30 مترًا مدن الساحل، ومات أكثر من 36,000 شخص.

يروي هذا الفيلم الوثائقي ({M} دقيقة) القصة كاملة: الجبل "النائم"، والسياح الذين صعدوا إلى الفوهة في مايو، وليلة الرعب ونار القديس إلمو، وانفجار الساعة 10:02، والأمواج العملاقة والسفينة الحربية التي حُملت 3 كيلومترات إلى البر، والنار فوق البحر، والظلام في الظهيرة، والجزيرة التي اختفت، والسماء الحمراء فوق العالم، وأول خبر عالمي، وأناك كراكاتاو، ابن كراكاتوا.

مع خرائط ورسوم بيانية متحركة: مضيق سوندا، والجدول الزمني، ومدى انتشار الصوت، وموجة الضغط، وحجم الأمواج، والجزيرة قبل وبعد.

إعادة تمثيل تاريخية سينمائية (CGI). المسارات الصوتية: الهندية (الأصلية)، والإنجليزية، والعربية، والتاميلية، والإسبانية.''',
  tags='كراكاتوا, بركان كراكاتوا, انفجار كراكاتوا, أعلى صوت في التاريخ, بركان, تسونامي, وثائقي تاريخي, krakatoa, krakatoa arabic, krakatoa documentary',
  hashtags='#كراكاتوا #بركان #وثائقي #تاريخ #Krakatoa'),
 'Tamil': dict(
  title='கிரகட்டோவா 1883: வரலாற்றின் மிகப் பெரிய சத்தம் | முழு ஆவணப்படம்',
  desc=f'''1883 ஆகஸ்ட் 27 அன்று, ஜாவாவுக்கும் சுமத்ராவுக்கும் இடையே உள்ள கிரகட்டோவா எரிமலைத் தீவு வெடித்துச் சிதறியது. அதன் சத்தம் 4,800 கி.மீ தொலைவில் கேட்டது, காற்றழுத்த அலை பூமியை ஏழு முறை சுற்றியது, 30 மீட்டருக்கும் உயரமான சுனாமி அலைகள் கரையோர நகரங்களை அழித்தன, 36,000-க்கும் மேற்பட்டோர் உயிரிழந்தனர்.

இந்த {M} நிமிட ஆவணப்படம் முழு கதையையும் சொல்கிறது: "தூங்கும்" மலை, மே மாதம் பள்ளத்தின் மேல் ஏறிய சுற்றுலாப் பயணிகள், பயங்கர இரவும் செயின்ட் எல்மோவின் நெருப்பும், 10:02 வெடிப்பு, பெரும் அலைகளும் 3 கி.மீ உள்ளே தூக்கிச் செல்லப்பட்ட போர்க்கப்பலும், கடல் மேல் நெருப்பு, நண்பகலில் இருள், மறைந்த தீவு, உலகெங்கும் சிவந்த வானம், முதல் உலகச் செய்தி, கிரகட்டோவாவின் குழந்தை அனாக் கிரகட்டாவ்.

அனிமேஷன் வரைபடங்கள் மற்றும் விளக்கப்படங்களுடன்: சுண்டா நீரிணை, காலவரிசை, சத்தம் சென்ற தூரம், அழுத்த அலை, அலைகளின் உயரம், முன்னும் பின்னும் தீவு.

சினிமா பாணி வரலாற்று மறுஉருவாக்கம் (CGI). ஆடியோ டிராக்குகள்: இந்தி (அசல்), ஆங்கிலம், அரபு, தமிழ், ஸ்பானிஷ்.

Tamil voice: Piper "ta_IN-google-medium", trained on the Google Tamil speech dataset (CC BY-SA 4.0).''',
  tags='கிரகட்டோவா, எரிமலை, கிரகட்டோவா வெடிப்பு, சுனாமி, krakatoa tamil, krakatoa in tamil, volcano tamil, krakatoa 1883, history in tamil, documentary tamil',
  hashtags='#கிரகட்டோவா #Krakatoa #எரிமலை #History'),
 'Spanish': dict(
  title='Krakatoa 1883: El sonido más fuerte de la historia | Documental completo',
  desc=f'''El 27 de agosto de 1883, la isla volcánica de Krakatoa, entre Java y Sumatra, estalló. La explosión se oyó a 4.800 km, su onda de presión dio siete vueltas a la Tierra, tsunamis de más de 30 metros arrasaron las ciudades de la costa y murieron más de 36.000 personas.

Este documental de {M} minutos cuenta toda la historia: la montaña "dormida", los turistas que subieron al cráter en mayo, la noche del terror y el fuego de San Telmo, la explosión de las 10:02, las olas gigantes y el cañonero arrastrado 3 km tierra adentro, el fuego sobre el mar, la oscuridad al mediodía, la isla que desapareció, los cielos rojos sobre el mundo, la primera noticia global y Anak Krakatau, el hijo de Krakatoa.

Con mapas e infografías animadas: el estrecho de la Sonda, la cronología, hasta dónde llegó el sonido, la onda de presión, el tamaño de las olas y la isla antes y después.

Una reconstrucción histórica cinematográfica (CGI). Pistas de audio: hindi (original), inglés, árabe, tamil y español.''',
  tags='krakatoa, krakatoa 1883, erupción del krakatoa, volcán krakatoa, el sonido más fuerte de la historia, documental krakatoa, tsunami, volcanes, documental de historia, krakatoa en español',
  hashtags='#Krakatoa #Volcán #Documental #Historia'),
}
NOTE = {k: f'YouTube Studio > Languages > Add language: {k} > Title & description: paste the title and description above. Dub: Add > upload Krakatoa-{k}-Dub.wav. Subtitles: Krakatoa-Subtitles-{k}.srt. Thumbnail: Krakatoa-Thumbnail-{k}.jpg (language thumbnails, where available).' for k in L}
for lang, d in L.items():
    ch = '\n'.join(f'{mmss(o)} {n}' for o, n in zip(offs, CH[lang]))
    txt = f"TITLE\n-----\n{d['title']}\n\n\nDESCRIPTION\n-----------\n{d['desc']}\n\n{ch}\n\n{d['hashtags']}\n\n\nTAGS\n----\n{d['tags']}\n\n\nHOW TO ADD THIS LANGUAGE\n------------------------\n{NOTE[lang]}\n"
    open(f'{OUT}/{lang}/Krakatoa-{lang}-Title-Description.txt', 'w').write(txt)
    print(lang, len(d['title']))
