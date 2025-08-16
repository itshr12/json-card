let data=[];
const perpage=15;
let cp=1;

async function nam() {

  const res=await fetch('usermockdetail.json');
  data=await res.json();
  start(cp);
  paging();
}

function start(p){
  const lcp=(p-1)*perpage;
  const ecp=p*perpage;
  const cit=data.slice(lcp,ecp);

  const dincan=document.getElementById('cont');
  dincan.innerHTML=cit.map(item => `<div class="item">Age: ${item.name} Email:${item.email} Roll:${item.roll} <br> Location:${item.location} <br> Id: ${item.id} </div>`).join('');
}

function paging(){
  const cal=Math.ceil(data.length/perpage);
  const perpagecon=document.getElementById('pagcon');

  let buttonsHTML = '';

      for (let i = 1; i <= cal; i++) {
        buttonsHTML += `<span class="page-item ${i === cp ? 'active' : ''}" onclick="goToPage(${i})">${i}</span>`;
      }

      perpagecon.innerHTML = buttonsHTML;
}

    function goToPage(p) {
      cp = p;
      start(p);
      paging();
    }
    
nam();