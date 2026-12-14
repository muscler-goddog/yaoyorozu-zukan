// Main axis runs towards -Z. All dimensions and collision distances in metres.
export const X=-2.56, Y=4, Z=-47, deck=1.2, dais=2.16;
export const halls=[
  {name:'Haiden',w:18,d:10,z:0,f:deck,e:6.55,r:11.4,n:5,m:3},
  {name:'Heiden',w:6,d:8,z:-9,f:deck,e:5.92,r:8.18,n:2,m:3},
  {name:'Honden',w:10,d:8,z:-17,f:dais,e:7.46,r:12.4,n:3,m:3}
];
export function storey(x,z){
  const a=Math.abs(x-X),s=z-Z;
  if(a<=2.56&&s<=9&&s>6.5)return Y+deck*(9-s)/2.5;
  if(a<=10.5&&Math.abs(s)<=6.5)return Y+deck;
  if(a<=3&&s<-5&&s>=-13)return Y+deck+.96*Math.min(1,Math.max(0,(-s-10.45)/1.98));
  if(a<=6.35&&s< -11.65&&s>=-22.35)return Y+dais;
}
export function clearing(x,z){
  return z<-29&&z>-80&&Math.abs(x-X)<(z<-71?14:(z<-40?22:17));
}
