export type Lang = 'en' | 'pcm' | 'yo' | 'ha' | 'ig'

export const LANGS: { code: Lang; short: string; label: string }[] = [
  { code: 'en', short: 'EN', label: 'English' },
  { code: 'pcm', short: 'PCM', label: 'Naijá (Pidgin)' },
  { code: 'yo', short: 'YO', label: 'Yorùbá' },
  { code: 'ha', short: 'HA', label: 'Hausa' },
  { code: 'ig', short: 'IG', label: 'Igbo' },
]

/**
 * Starter translations. Every non-English string should be reviewed by a
 * native speaker before launch; diacritics are preserved as written.
 */
const dict = {
  home: { en: 'Home', pcm: 'Home', yo: 'Ilé', ha: 'Gida', ig: 'Ụlọ' },
  about: { en: 'About', pcm: 'About Us', yo: 'Nípa Wa', ha: 'Game da Mu', ig: 'Banyere Anyị' },
  game: { en: 'The Game', pcm: 'Di Game', yo: 'Eré Náà', ha: 'Wasan', ig: 'Egwuregwu' },
  news: { en: 'News', pcm: 'Gist', yo: 'Ìròyìn', ha: 'Labarai', ig: 'Akụkọ' },
  media: { en: 'Media', pcm: 'Media', yo: 'Àwòrán', ha: 'Hotuna', ig: 'Foto' },
  contact: { en: 'Contact', pcm: 'Contact Us', yo: 'Kàn Sí Wa', ha: 'Tuntuɓe Mu', ig: 'Kpọtụrụ Anyị' },
  hub: { en: 'League Hub', pcm: 'League Hub', yo: 'Ibùdó Líìgì', ha: 'Cibiyar Gasa', ig: 'Ebe Asọmpi' },
  tickets: { en: 'Get Tickets', pcm: 'Buy Ticket', yo: 'Ra Tíkẹ́ẹ̀tì', ha: 'Sayi Tikiti', ig: 'Zụta Tiketi' },
  explore: { en: 'Explore LBCL', pcm: 'Check LBCL', yo: 'Ṣàwárí LBCL', ha: 'Bincika LBCL', ig: 'Chọpụta LBCL' },
  fixtures: { en: 'View All Fixtures', pcm: 'See All Fixtures', yo: 'Wo Gbogbo Ìdíje', ha: 'Duba Duk Wasanni', ig: 'Lee Egwuregwu Niile' },
  learn: { en: 'Learn More', pcm: 'Learn More', yo: 'Kọ́ Síi', ha: 'Ƙara Koyo', ig: 'Mụtakwuo' },
  read: { en: 'Read More', pcm: 'Read Am', yo: 'Ka Síi', ha: 'Karanta Ƙari', ig: 'Gụkwuo' },
  profile: { en: 'View Profile', pcm: 'See Profile', yo: 'Wo Àkọsílẹ̀', ha: 'Duba Bayani', ig: 'Lee Profaịlụ' },
  nextGame: { en: 'Next Game', pcm: 'Next Match', yo: 'Ìdíje Tó Kàn', ha: 'Wasa Na Gaba', ig: 'Egwuregwu Na-abịa' },
  heroA: { en: 'Our community, ', pcm: 'Naija, na our game!', yo: 'Ère wa ni èyí.', ha: 'Wasanmu ne wannan.', ig: 'Egwu anyị bụ nke a.' },
  heroB: { en: 'Our league.', pcm: 'Na our pride.', yo: 'Ìyì wa ni èyí.', ha: 'Alfaharinmu ne.', ig: 'Nganga anyị bụ nke a.' },
  heroSub: {
    en: 'Experience the passion, energy and talent of Nigerian basketball. Discover the game, celebrate our players and be part of the LBCL movement.',
    pcm: 'Come feel di passion, di energy and di talent of Naija basketball. Sabi di game, hail our players and join di LBCL movement.',
    yo: 'Ní ìrírí ìtara, agbára àti ẹ̀bùn bọ́ọ̀lù-àpẹ̀rẹ̀ Nàìjíríà. Mọ eré náà, ṣe ayẹyẹ àwọn òṣèré wa, kí o sì darapọ̀ mọ́ ẹgbẹ́ LBCL.',
    ha: 'Ka ji daɗin sha’awa, kuzari da hazakar ƙwallon kwando ta Najeriya. Gano wasan, yaba wa ’yan wasanmu, ka shiga tafiyar LBCL.',
    ig: 'Nweta mmasị, ike na nkà nke bọọlụ basket Naịjirịa. Chọpụta egwuregwu ahụ, too ndị egwuregwu anyị, ma soro na njem LBCL.',
  },
  motto: {
    en: 'Our community, Our league.',
    pcm: 'We build am for Naija. We make am for di game.',
    yo: 'A kọ́ ọ fún Nàìjíríà. A ṣe é fún eré náà.',
    ha: 'An gina shi don Najeriya. An yi shi don wasan.',
    ig: 'E wuru ya maka Naịjirịa. E mere ya maka egwuregwu.',
  },
  subscribe: { en: 'Subscribe', pcm: 'Join', yo: 'Forúkọsílẹ̀', ha: 'Yi Rajista', ig: 'Debanye Aha' },
} satisfies Record<string, Record<Lang, string>>

export type TKey = keyof typeof dict

export function t(lang: Lang, key: TKey): string {
  return dict[key][lang] ?? dict[key].en
}

export const LEAGUE_HUB_URL = 'https://fixtures.lbcl.ng'
export const SCHOOL_URL = 'https://school.lbcl.ng'
export const WB2_URL = 'https://wb2.lbcl.ng'
export const TICKETS_URL = 'https://tickets.LBCL.ng'
