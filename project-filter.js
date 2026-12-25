// Programmierer: Alain Kropf
const AlainKropf={filter:document.querySelector('.price-filter'),cards:[...document.querySelectorAll('.project-card[data-price]')],unpriced:document.querySelector('[data-unpriced]'),start:document.querySelector('#released-title')};
const ANGK={
  group(price){return price===0?'free':price<5?'under':'from'},
  apply(){
    const active=[...AlainKropf.filter.querySelectorAll('input:checked')].map(input=>input.value);
    AlainKropf.cards.forEach(card=>{card.hidden=active.length>0&&!active.includes(ANGK.group(Number(card.dataset.price)))});
    AlainKropf.unpriced.hidden=active.length>0;
  }
};
AlainKropf.filter.hidden=false;
AlainKropf.filter.addEventListener('change',()=>{ANGK.apply();if(AlainKropf.start.getBoundingClientRect().top<0)AlainKropf.start.scrollIntoView()});
ANGK.apply();
// ANGK
