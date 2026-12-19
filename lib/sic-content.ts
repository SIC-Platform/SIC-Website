export type Club = { name: string; english: string; category: string; sourceId: string; icon: string };
export const categories = [
  { id: 'medicine', name: 'الطب', english: 'Medicine', tone: 'teal' },
  { id: 'surgery', name: 'الجراحة', english: 'Surgery', tone: 'blue' },
  { id: 'pediatrics', name: 'طب الأطفال', english: 'Pediatrics', tone: 'purple' },
  { id: 'obgyn', name: 'النساء والولادة', english: 'OBGYN', tone: 'coral' },
];
export const clubs: Club[] = [
  {name:'الطب الباطني',english:'Internal medicine',category:'medicine',sourceId:'1D4PKdMZk4ZWB3-3eCRivCIkniMxf0c3U',icon:'stethoscope'},
  {name:'طب الأعصاب',english:'Neurology',category:'medicine',sourceId:'1GYKmPdFAPTNG5d7OJYQm2cWjflMKJQ94',icon:'brain'},
  {name:'طب الطوارئ',english:'Emergency medicine',category:'medicine',sourceId:'1_tVxcVK9YJMvm82S4MJSB3oLqIVb3zJ6',icon:'activity'},
  {name:'الطب الوقائي',english:'Preventive medicine',category:'medicine',sourceId:'1MQgKMM20IoEGYaNUk5Nn0mSY9GWRqoph',icon:'shield'},
  {name:'الأمراض الجلدية',english:'Dermatology',category:'medicine',sourceId:'1gg2PdsdCMVETejVQ73E_FjJ5jIrTS4qt',icon:'sparkles'},
  {name:'طب الأسرة',english:'Family medicine',category:'medicine',sourceId:'1A2v_8qaBmM8Y1U4JXS0Lu3KUQ-jNyCOT',icon:'users'},
  {name:'جراحة المسالك البولية',english:'Urology',category:'surgery',sourceId:'18eZshtMeVAWbkkzmQNAinriHl_txiWZa',icon:'activity'},
  {name:'التخدير',english:'Anesthesia',category:'surgery',sourceId:'11aBu9EF8XoTXJYisKYN5TuIf6ft6Sz22',icon:'wind'},
  {name:'الأنف والأذن والحنجرة',english:'ENT',category:'surgery',sourceId:'1jEF8Es7NbfuN3N2njoYBAB2Crg_THSOo',icon:'ear'},
  {name:'جراحة الأعصاب',english:'Neurosurgery',category:'surgery',sourceId:'1xTVNTjmFvTeJ5gfSdeO4xw-s-dZD-zKT',icon:'brain'},
  {name:'طب وجراحة العيون',english:'Ophthalmology',category:'surgery',sourceId:'1GfZElB4fiFAz_orDdVtprI5SlTzi0Pqc',icon:'eye'},
  {name:'الجراحة العامة',english:'General surgery',category:'surgery',sourceId:'1sv7c167-IuyYJXaQEx2KYUHJfuwtvwDK',icon:'scissors'},
  {name:'جراحة التجميل',english:'Plastic surgery',category:'surgery',sourceId:'1sG9SDGadxDbICeQZ8BUsqwpCjydAxUK-',icon:'scan'},
  {name:'جراحة العظام',english:'Orthopedics',category:'surgery',sourceId:'1Yzfn6Pb8RaNaq7OmyUMzLKm5s1gP5ggb',icon:'bone'},
  {name:'طب الأطفال العام',english:'General pediatrics',category:'pediatrics',sourceId:'1LVtzyweWIESghF1YF8ZO742OGk94gq11',icon:'baby'},
  {name:'طب أعصاب الأطفال',english:'Pediatric neurology',category:'pediatrics',sourceId:'1xyQZiIH8v-dpbJpvslifMFDYbzCZcmw3',icon:'brain'},
  {name:'النساء والولادة',english:'Obstetrics & gynecology',category:'obgyn',sourceId:'19LkyY4RD3oCiXDHO4lXJgyUhiIrxTlwe',icon:'heart'},
];
export const teams = [
 { name:'المحتوى',english:'Content',icon:'pen',number:'01',sourceId:'11nYvOBCxvXQaKUFtG4qcQdNxWTo4m1xB'},
 { name:'اللوجستيات والتنظيم',english:'Logistics & organizing',icon:'calendar',number:'02',sourceId:'1_ybzN2aSlI-qXFoTWGxkFiezpW-zWUMg'},
 { name:'الإعلام',english:'Media',icon:'camera',number:'03',sourceId:'1y8bQG-Dvp9QGaVkDMQBIuhrt4geZ2C-b'},
];
export function filterClubs(query: string, category: string) {
 const normalize = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[\u064B-\u065F\u0670\u0300-\u036f]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').trim();
 const q = normalize(query);
 return clubs.filter(c => (category==='all' || c.category===category) && normalize(c.name+' '+c.english).includes(q));
}
