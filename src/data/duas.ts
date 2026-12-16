import { Dua } from '@/types';

export const DUAS: Dua[] = [
  {
    id: 1,
    title: 'Ramadan Doa for Fasting',
    description: 'The intention (Niyyah) for beginning the fast before dawn (Sahoor).',
    arabic: 'وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ',
    transliteration: 'Wa bisawmi ghadin nawaitu min shahri Ramadan.',
    translation: 'I intend to keep the fast for tomorrow in the month of Ramadan.',
    translationBn: 'আমি রমজান মাসের আগামীকালের রোজা রাখার নিয়ত করলাম।',
    tag: 'sehri',
  },
  {
    id: 2,
    title: 'Ramadan Doa for Iftar',
    description: 'The supplication recited upon breaking the fast at sunset (Maghrib).',
    arabic: 'اللَّهُمَّ إِنِّي لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ',
    transliteration: 'Allahumma inni laka sumtu wa bika amantu wa ‘alaika tawakkaltu wa ‘ala rizqika aftartu.',
    translation: 'O Allah! I fasted for You and I believe in You and I put my trust in You and I break my fast with Your sustenance.',
    translationBn: 'হে আল্লাহ! আমি তোমার জন্য রোজা রেখেছি, তোমার প্রতি ঈমান এনেছি, তোমার উপর ভরসা করেছি এবং তোমার দেয়া রিজিক দিয়ে ইফতার করলাম।',
    tag: 'iftar',
  },
  {
    id: 3,
    title: 'Istighfar',
    description: 'The supplication for seeking forgiveness from Allah Almighty.',
    arabic: 'أَسْتَغْفِرُ اللَّهَ رَبِّي مِنْ كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullaha rabbi min kulli dhambin wa atubu ilaih.',
    translation: 'I seek forgiveness from Allah, my Lord, for every sin, and I turn to Him in repentance.',
    translationBn: 'আমি আমার রব আল্লাহর কাছে সকল গুনাহ থেকে ক্ষমা চাই এবং তাঁর কাছে তওবা করি।',
    tag: 'istighfar',
  },
];
