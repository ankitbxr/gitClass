let heading = document.getElementById("head");


const sentence = [

  "Dream big, work hard, and never give up.",
  "Believe in yourself and make your dreams come true.",
  "Success begins with hard work and strong determination.",
  "Your future depends on what you do today.",
  "Never stop learning, because life never stops teaching.",
  "Small steps every day lead to big achievements.",
  "Discipline is the key to achieving your biggest dreams.",
  "Turn your failures into lessons and keep moving forward.",
  "Work hard silently and let your success make noise.",
  "Every expert was once a beginner who never quit.",
  "Aaj ki mehnat, kal ki safalta banegi.",
  "Sapne bade rakho aur mehnat usse bhi badi karo.",
  "Bahane chhodo aur apne lakshya par dhyan do.",
  "Khud par bharosa rakho, manzil zaroor milegi.",
  "Waqt ki kadar karo, waqt badalna sikha dega.",
  "Har din kuch naya seekho aur aage badho.",
  "Mehnat ka koi shortcut nahi hota, sirf dedication hota hai.",
  "Girkar sambhalna hi asli jeet ki pehchaan hai.",
  "Aaj padho, kal apne sapno ko jiyo.",
  "Mushkilein jitni badi hongi, jeet utni khaas hogi."
];





let i = 0
let isDelete = false;
let text = sentence[i];
let idx = 0





setInterval(() => {

  if(i === sentence.length){
    i=0;
  }

  text = sentence[i];
  heading.textContent = text;
  
  
  if(!isDelete){
    idx++
    heading.textContent = text.slice(0,idx);
  }else{
    idx--;
    heading.textContent = text.slice(0,idx);
    }
    
    
    if(idx === 0){
      isDelete = false;
      i++;
    }
    
    if(idx === sentence[i].length){
      isDelete = true;
      
    }
    
}, 150);










