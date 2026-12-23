export type Room='village'|'workshop'|'home'|'foodhall'|'sleigh';
export const gameState={name:'',stars:0,unlocked:1,activities:{decorate:false,wrap:false,food:false,carol:false,sleigh:false},room:'village' as Room};
export const save=()=>localStorage.setItem('christmas-dsa-state',JSON.stringify(gameState));
export const load=()=>{try{Object.assign(gameState,JSON.parse(localStorage.getItem('christmas-dsa-state')||'{}'))}catch{}};
