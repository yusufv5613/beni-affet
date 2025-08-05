const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const questionText = document.getElementById('question');
const mainContainer = document.getElementById('mainContainer');
const imageContainer = document.getElementById('imageContainer');
const videoContainer = document.getElementById('videoContainer');
const finalText = document.getElementById('finalText');
const finalImage = document.getElementById('finalImage');
const finalVideo = document.getElementById('finalVideo');

let noClickCount = 0;

noBtn.addEventListener('click', () => {
    noClickCount++;
    const currentHeight = yesBtn.offsetHeight;
    
    yesBtn.style.height = `${currentHeight * 1.5}px`;
    yesBtn.style.fontSize = `${1.5 + noClickCount * 0.4}em`;
    yesBtn.style.padding = `${20 + noClickCount * 10}px`;

    switch (noClickCount) {
        case 1:
            questionText.textContent = "Emin misin?";
            break;
        case 2:
            questionText.textContent = "Sanırım yanlış kişiye attım, çünkü sevgilim bana kıyamaz.";
            break;
        case 3:
            questionText.textContent = "Grev yapmaya geleyim mi?";
            break;
        case 4:
            mainContainer.style.opacity = '0'; // Ana içeriği yavaşça gizle
            setTimeout(() => {
                mainContainer.classList.add('hidden');
                videoContainer.classList.add('visible'); // Videoyu göster
                finalVideo.src = 'son_video.mp4'; // Videonun ismini kontrol et
                finalVideo.play();
            }, 500); // Yarım saniye sonra gizle
            break;
    }
});

yesBtn.addEventListener('click', () => {
    mainContainer.style.opacity = '0'; // Ana içeriği yavaşça gizle
    setTimeout(() => {
        mainContainer.classList.add('hidden');
        imageContainer.classList.add('visible'); // Fotoğrafı göster
        finalText.textContent = "Hemen kocanın yanına gir çünkü özür dilemek için seni bekliyor.";
        finalImage.src = 'ozur_fotografi.jpg'; // Fotoğrafın ismini kontrol et
    }, 500);
});