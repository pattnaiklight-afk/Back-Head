// BACK HEAD - Password Sirf Ek Baar - Login Pe Hi
let currentTab = 'home';
function showPopup(html){ let p=document.getElementById('popup'); if(!p) return; p.innerHTML=html; p.classList.add('show'); setTimeout(()=>p.classList.remove('show'),3000) }
function showOutput(title, details, extra=''){ document.getElementById('outputTitle').innerText = title; document.getElementById('outputBox').innerHTML = '<h4>'+title+'</h4>'+details; document.getElementById('outputExtra').innerHTML = extra; document.getElementById('outputDrawer').classList.add('open') }
function closeOutput(){ document.getElementById('outputDrawer').classList.remove('open') }
// Password ab har page pe nahi mangega - Sirf index.html login pe mangega
// Agar login nahi kiya hai to dashboard pe bhej dega
function checkPass(){
  if(sessionStorage.getItem('bhLogin') !== 'yes'){
    // Pehli baar hai to login pe bhejo, har page pe prompt mat dikhao
    if(!location.pathname.includes('index.html')){
      location.href = 'index.html';
      return;
    }
  }
}
function doLogin(){
  let v = document.getElementById('pass').value;
  if(v === (localStorage.getItem('dashPass') || '1234')){
    sessionStorage.setItem('bhLogin','yes');
    location.href = 'dashboard.html';
  } else alert('Galat Password!');
}
function qrImg(code){ return 'https://api.qrserver.com/v1/create-qr-code/?size=120x120&data='+encodeURIComponent(code) }