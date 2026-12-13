import {Workshop,sides} from './joinery.js';
import {X,Z,deck} from './plan.js';
import {block} from './halls.js';
import {clamp,smooth} from './space.js';

export function locationName(p){
  const x=Math.abs(p.x-X),z=p.z-Z;
  if(Math.abs(p.z)<1.6&&Math.abs(p.x)<4.1)return '鳥居';
  if(x<=5&&z< -13&&z>=-21)return '本殿';
  if(x<=3&&z< -5&&z>=-13)return '幣殿';
  if(x<=9&&Math.abs(z)<=5)return '拝殿';
  return z<16?'境内':'朝霧の参道';
}

export function entry(root,m,s,inner){
  const leaves=[];
  const track=new Workshop(root,'Haiden_Kamoi',0,deck,4.61);
  for(const y of [.019,3.45])track.box(m.sugi,0,y,0,6.98,y<1?.038:.16,.21);
  track.finish();
  for(const t of sides){
    const b=new Workshop(root,'Haiden_Hikido_'+t,t*.86,deck,4.61,0,'position.x',t>0?[.86,2.54]:[-2.54,-.86]);
    for(let j=0;j<12;j++)b.box(m.sugi,(j-5.5)*.143,1.72,0,.141,3.32,.066);
    for(const k of sides){
      b.box(m.urushi,k*.786,1.71,0,.131,3.34,.13);
      b.box(m.raden,0,2.08,k*.043,1.45,1.88,.022);
      for(let i=-6;i<=6;i++)b.box(m.hinoki,i*.108,2.08,k*.066,.036,1.86,.043);
      for(let i=0;i<6;i++)b.box(m.sugi,0,1.29+i*.32,k*.064,1.47,.041,.052);
      b.box(m.gilt,-t*.758,1.23,k*.081,.061,.349,.019);
      b.box(m.urushi,-t*.758,1.23,k*.094,.039,.284,.014);
    }
    for(const y of [.151,.99,3.222])b.box(m.urushi,0,y,0,1.72,.178,.15);
    leaves.push([t,b.finish(),block(s,t*.86,4.61,1.72,.156)]);
  }
  const near=p=>Math.abs(p.x-X)<2.62&&Math.abs(p.z-Z-4.61)<3.65;
  const blocked=p=>Math.abs(p.x-X)<2.08&&Math.abs(p.z-Z-4.61)<.41;
  let q=0,target=0;
  return {
    prompt(p){
      if(!near(p))return inner.prompt(p);
      if(target&&blocked(p))return '引き戸から少し離れてください';
      if(target&&Math.abs(p.x-X)<1.01&&p.z-Z>6.45)return '賽銭箱の左右から拝殿へ入れます';
      return target?'E　拝殿の戸を閉じる':'E　拝殿の戸を開く';
    },
    toggle(p){
      if(!near(p))inner.toggle(p);
      else if(!target||!blocked(p))target=1-target;
    },
    update(p,dt){
      inner.update(p,dt);
      if(q===target)return;
      if(!target&&blocked(p))target=1;
      q=clamp(q+Math.sign(target-q)*dt*1.14);
      for(const [t,g,hit] of leaves){
        g.position.x=t*(.86+1.68*smooth(0,1,q));hit.x=X+g.position.x;
      }
    }
  };
}
