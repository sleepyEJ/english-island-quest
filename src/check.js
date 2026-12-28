const fs=require('fs');eval(fs.readFileSync(__dirname+'/data.js','utf8').replace('const UNITS','globalThis.UNITS'));
const nv=['club, drum, first, grade, guitar, hard, luck, second, show, ski, song, spell, third, wear','also, bright, card, clear, cold, fall, field, little, river, season, sky, spring, trip, warm, winter','campaign, earth, off, paper, poster, save, shirt, turn, twenty-one, twenty-three, twenty-two, when, world','because, belt, birdhouse, break, congratulation, test, why, worry, wrong','bank, block, hospital, hungry, left, restaurant, restroom, stop, store, straight, town','aunt, daughter, dress, eye, hair, long, of, same, sand, short','after, biscuit, course, laser, light, number, soft, tell','always, baby, catch, clock, dribble, fast, giraffe, give, goal, heavy, race, side, strong, than, tower, win','any, child, forest, hamburger, plan, program, room, stay, tent, village, zoo','almost, die, enough, exercise, habit, healthy, life, lot, member, nothing, often, once, should, tooth, twice','air, boomerang, clever, hit, into, sari','boy, forget, quiz, street, wall, wish'];
let bad=0;const e=(...a)=>{bad++;console.log(...a)};
UNITS.forEach((u,i)=>{const n=i+1;
 nv[i].split(', ').forEach(w=>{if(!u.words.some(x=>x.en.split(' ').includes(w)))e(n,'신출 누락',w)});
 for(const k of['en','ko']){if(new Set(u.words.map(w=>w[k])).size!==u.words.length)e(n,'dup word',k);if(new Set(u.sents.map(w=>w[k])).size!==u.sents.length)e(n,'dup sent',k)}
 u.words.forEach(w=>{if(!w.exko)e(n,'field',w);if(!new RegExp('(^|[^a-z])'+w.en+'([^a-z]|$)','i').test(w.ex))e(n,'ex',w.en,w.ex)});
 if(u.sents.length!==12)e(n,'count',u.sents.length);
 u.sents.forEach(s=>{if(s.ch.map(c=>c.en).join(' ')!==s.en)e(n,'chunks',s.en,s.ch.map(c=>c.en).join(' '));if(s.ch.filter(c=>c.key).length!==1)e(n,'key',s.en);if(!u.tips[s.tip])e(n,'tip',s.en);if(s.ch.some(c=>!c.ko))e(n,'ko',s.en);if(s.en.split(' ').length<3)e(n,'short',s.en)});
 if(new Set(u.sents.flatMap(s=>s.ch.filter(c=>c.key).map(c=>c.ko))).size<4)e(n,'few keys');
 console.log(n,u.words.length,u.sents.length)});
console.log('bad',bad)
