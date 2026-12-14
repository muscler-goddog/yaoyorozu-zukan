// Phase 3A. New hall coordinates in metres; local +Z is the approach.
export const X=-2.56,Y=4,Z=-58,deck=1.2;
export const hallPlan=Object.freeze({width:24,depth:30,ceiling:10.7,eave:11.35,ridge:17.25,veranda:1.5,front:15,doorHalf:2.4,stairHalf:3.4,stairFront:19,stairBack:16.5,altarFront:-8,altarBack:-14.3});
export const tatamiPlan=Object.freeze({short:.955,long:1.91,columns:9,rows:6,aisle:1.91,front:13.11,thickness:.04});
export function mats(){
  const p=tatamiPlan, result=[];
  for(const side of [-1,1])for(let row=0;row<p.rows;row++)for(let col=0;col<p.columns;col++){
    result.push({side,row,col,x:side*(p.aisle/2+(col+.5)*p.short),z:p.front-(row+.5)*p.long,w:p.short,d:p.long});
  }
  return result;
}
export function floorHeight(x,z){
  const a=Math.abs(x-X),s=z-Z,p=hallPlan,t=tatamiPlan;
  if(a<=p.stairHalf&&s>p.stairBack&&s<=p.stairFront)return Y+deck*(p.stairFront-s)/(p.stairFront-p.stairBack);
  if(a<=p.width/2+p.veranda&&Math.abs(s)<=p.depth/2+p.veranda){
    const tatami=a>=t.aisle/2&&a<=t.aisle/2+t.columns*t.short&&s>=t.front-t.rows*t.long&&s<=t.front;
    return Y+deck+(tatami?t.thickness:0);
  }
}
export function hallClearing(x,z){return z<-36&&z>-80&&Math.abs(x-X)<19;}
export function inHall(p){return Math.abs(p.x-X)<12&&Math.abs(p.z-Z)<15;}
export function placeName(p){
  if(Math.abs(p.z)<1.6&&Math.abs(p.x)<4.1)return '鳥居';
  if(inHall(p))return '大本堂';
  if(p.z<Z+22)return '境内';
  return '朝霧の参道';
}
