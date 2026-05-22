const data={
  vocal:{img:'assets/img/vocal.jpg',role:'Vocal / Frontwoman',name:'Мария Огнева',lead:'Голос Fire Girls: сцена, микрофон, нерв и золотой свет индустриального ангара.',persona:'Мария ведёт концерт как театральный ритуал: резкий взгляд, плотная подача, вокал на границе мелодии и крика.',gear:'Gold vintage microphone, custom in-ear system, black leather stage rig.',bio:'Родилась в большом городе, где клубные подвалы соседствовали с академической школой вокала. В Fire Girls соединяет драматический тембр, metalcore-энергию и визуальный fashion-перформанс.'},
  guitar:{img:'assets/img/guitar.jpg',role:'Lead Guitar',name:'Алина Шторм',lead:'Гитарный двигатель группы: тяжёлые риффы, холодный взгляд и чёрный Les Paul.',persona:'Алина держит левый фланг сцены: минимум жестов, максимум веса в каждом ударе медиатора.',gear:'Black Les Paul style guitar, high-gain amp stack, leather strap with brass studs.',bio:'Её почерк — сухой атакующий рифф, плотные дабл-треки и резкие соло-вставки. Визуально она строит образ тёмной южной рок-иконы без лишних украшений.'},
  bass:{img:'assets/img/bass.jpg',role:'Bass Guitar',name:'Элисон Блэк',lead:'Нижний контур Fire Girls: бас, грув и спокойная агрессия.',persona:'Элисон не спорит с ритмом — она его формирует. Её партия звучит как двигатель ночной трассы.',gear:'Yellow Jazz Bass style instrument, black hardware, heavy cabinet line.',bio:'В Fire Girls Элисон отвечает за плотность, кач и сценическую геометрию. Её образ — глянцевая кожа, жёлтый бас и уверенная холодная пластика.'},
  drums:{img:'assets/img/drums.jpg',role:'Drums',name:'Ника Блейз',lead:'Ударная архитектура проекта: золото установки, жёсткий грув и чистая механика.',persona:'Ника работает как метроном в огне: мощно, точно, без декоративной суеты.',gear:'Gold Yamaha style drum kit, double pedal, brass cymbals, industrial riser.',bio:'Её партия собирает весь проект в один ударный каркас. На сцене Ника выглядит как командный центр группы: минимальное движение лица, максимальная сила рук.'}
};
window.addEventListener('load',()=>{setTimeout(()=>document.getElementById('loader').classList.add('is-hidden'),450)});
if(window.gsap){gsap.registerPlugin(ScrollTrigger);}
let lenis;
if(window.Lenis){lenis=new Lenis({smoothWheel:true,lerp:.08});function raf(t){lenis.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf);}
if(window.gsap){
  gsap.to('[data-parallax]',{yPercent:16,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.utils.toArray('.reveal').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 82%'}}));
  if(innerWidth>900){const track=document.getElementById('eventsTrack');gsap.to(track,{x:()=>-(track.scrollWidth-innerWidth+innerWidth*.34),ease:'none',scrollTrigger:{trigger:'.events',start:'top top',end:()=>'+='+(track.scrollWidth),pin:true,scrub:1}})}
}
const profile=document.getElementById('profile');
const setText=(id,v)=>document.getElementById(id).textContent=v;
document.querySelectorAll('.member-card').forEach(btn=>btn.addEventListener('click',()=>{const m=data[btn.dataset.member];document.getElementById('profileImg').src=m.img;setText('profileRole',m.role);setText('profileName',m.name);setText('profileLead',m.lead);setText('profilePersona',m.persona);setText('profileGear',m.gear);setText('profileBio',m.bio);profile.classList.add('is-open');profile.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}));
document.getElementById('profileClose').addEventListener('click',()=>{profile.classList.remove('is-open');profile.setAttribute('aria-hidden','true');document.body.style.overflow=''});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&profile.classList.contains('is-open'))document.getElementById('profileClose').click()});
