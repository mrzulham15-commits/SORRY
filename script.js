const nameCard = document.getElementById('nameCard');
const apologyCard = document.getElementById('apologyCard');
const nicknameInput = document.getElementById('nickname');
const submitName = document.getElementById('submitName');
const apologyText = document.getElementById('apologyText');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const popup = document.getElementById('popup');
const heartsContainer = document.getElementById('hearts');
const popupTitle = document.getElementById('popupTitle');
const popupMsg = document.getElementById('popupMsg');
const audio = document.getElementById('bgm');

let noScale = 1.0;
let yesScale = 1.0;
let nickname = '';

submitName.addEventListener('click', () => {
  // mainkan musik begitu tombol Lanjut diklik
  if (audio.paused) {
    audio.volume = 0.6;
    audio.play();
  }

  nickname = nicknameInput.value.trim();
  if (!nickname) {
    alert('Isi dulu nama panggilan kamu dong 😳');
    return;
  }

  nameCard.style.display = 'none';
  apologyCard.style.display = 'block';

  const apologyTitle = apologyCard.querySelector('h1');
  apologyTitle.textContent = `${nickname},  KIPLIIIII MINTAAA MAAF 🥺💖`;

  apologyText.innerHTML = `
  KIPLI GAK BERMAKSUD BIKIN KAMU KESEL, SAYANGGGKUU CINTAKUUU 💞<br><br>
  MAAFIN KIPLIII YA CINTAKUUU CANTIKKUUU 🥺💖✨<br><br>
  KIPLI TUH NGGAK PERNAH NIAT BUAT NYAKITIN KAMU, BENERAN... AKU CUMA PENGEN KAMU BAHAGIA TERUS, NGGAK PENGEN LIAT KAMU NGAMBEK ATAU NANGIS LAGI 😭💔<br><br>
  MAAF YA KALO SELAMA INI KIPLII KADANG KURANG PEKA, KADANG KURANG NGERTI PERASAAN KAMU. PADAHAL DALAM HATI AKU TUH SELALU PENGEN BUAT KAMU TERSENYUM SETIAP HARI 😔💐<br><br>
  AKU TAU AKU NGGAK SEMPURNA, TAPI YANG AKU RASAIN BUAT KAMU ITU TULUS, SUNGGUHAN DARI HATI ❤️<br><br>
  JADI TOLONG YA  SAYANGGGKUUU CINTAKUUUU 💕 MAAFIN SEMUA SALAHNYA KIPLIIIII 🙏😭<br><br>
  AKU JANJIII AKAN JADI LEBIH BAIK, AKU NGGAK MAU NGULANGIN LAGI HAL YANG BIKIN KAMU KECEWA. AKU SAYANGGG BANGET SAMA KAMU, LEBIHH DARI YANG KAMU PIKIR 😭💖<br><br>
  JADI... MAU KAN, MAAFINKAN KIPLI YAWWW ? 🥺💞
`;

});

noBtn.addEventListener('click', () => {
  noScale -= 0.1;
  if (noScale < 0.3) noScale = 0.3;
  yesScale += 0.1;
  if (yesScale > 1.8) yesScale = 1.8;
  noBtn.style.transform = `scale(${noScale})`;
  yesBtn.style.transform = `scale(${yesScale})`;
});

yesBtn.addEventListener('click', () => {
  popup.classList.add('active');
  popupTitle.textContent = `Makasih ya, ${nickname} 💕`;
  popupMsg.textContent = `Aku janji gak bakal bikin kamu kesel lagi 🥺✨`;
  generateHearts();
  setTimeout(() => {
    popup.classList.remove('active');
    noScale = 1;
    yesScale = 1;
    noBtn.style.transform = `scale(1)`;
    yesBtn.style.transform = `scale(1)`;
  }, 5000);
});

function generateHearts() {
  for (let i = 0; i < 12; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = `${Math.random() * 100 - 50}px`;
    heart.style.top = `${Math.random() * 40 - 20}px`;
    heart.style.animationDelay = `${Math.random() * 0.3}s`;
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 2000);
  }
}
