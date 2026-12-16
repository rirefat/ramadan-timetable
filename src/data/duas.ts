import { Dua } from '@/types';

export const DUAS: Dua[] = [
  {
    id: 1,
    title: 'Intention for fasting',
    description: 'A common wording of the intention (niyyah) for the next day’s fast, said at Sehri. The intention is in the heart; saying it aloud is optional.',
    arabic: 'وَبِصَوْمِ غَدٍ نَّوَيْتُ مِنْ شَهْرِ رَمَضَانَ',
    transliteration: 'Wa bisawmi ghadin nawaitu min shahri Ramadan.',
    translation: 'I intend to keep tomorrow’s fast of the month of Ramadan.',
    translationBn: 'আমি রমজান মাসের আগামীকালের রোজা রাখার নিয়ত করলাম।',
    tag: 'sehri',
  },
  {
    id: 2,
    title: 'Dua at Iftar',
    description: 'Commonly recited when breaking the fast at sunset.',
    arabic: 'اللَّهُمَّ إِنِّي لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ',
    transliteration: 'Allahumma inni laka sumtu wa bika amantu wa ‘alaika tawakkaltu wa ‘ala rizqika aftartu.',
    translation: 'O Allah, I fasted for You, I believe in You, I put my trust in You, and I break my fast with what You have provided.',
    translationBn: 'হে আল্লাহ! আমি তোমার জন্য রোজা রেখেছি, তোমার প্রতি ঈমান এনেছি, তোমার উপর ভরসা করেছি এবং তোমার দেয়া রিজিক দিয়ে ইফতার করলাম।',
    tag: 'iftar',
  },
  {
    id: 3,
    title: 'Istighfar',
    description: 'A short supplication asking Allah for forgiveness.',
    arabic: 'أَسْتَغْفِرُ اللَّهَ رَبِّي مِنْ كُلِّ ذَنْبٍ وَأَتُوبُ إِلَيْهِ',
    transliteration: 'Astaghfirullaha rabbi min kulli dhambin wa atubu ilaih.',
    translation: 'I seek forgiveness from Allah, my Lord, for every sin, and I turn to Him in repentance.',
    translationBn: 'আমি আমার রব আল্লাহর কাছে সকল গুনাহ থেকে ক্ষমা চাই এবং তাঁর কাছে তওবা করি।',
    tag: 'istighfar',
  },
];
