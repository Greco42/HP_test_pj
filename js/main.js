// ライトボックスの表示・閉じ処理

function showLabel(type) {
  console.log('選択された施工タイプ:', type);
  // 後日、型別に情報を表示する処理を追加可能
}

function openLightbox(imgSrc, caption, description) {
  const lightbox = document.getElementById('lightbox');
  const lightboxContent = lightbox.querySelector('.lightbox-content');
  
  lightboxContent.innerHTML = `
    <img src="${imgSrc}" alt="${caption}">
    <h3>${caption}</h3>
    <p>${description}</p>
  `;
  
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden'; // スクロールを防止
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  lightbox.classList.remove('active');
  document.body.style.overflow = ''; // スクロールを有効化
}

// ポートフォイルアイテムのクリックイベント
const portfolioItems = document.querySelectorAll('.portfolio-item');

portfolioItems.forEach(item => {
  item.addEventListener('click', function() {
    const img = this.querySelector('img');
    const caption = this.querySelector('h3').textContent;
    const description = this.querySelector('p').textContent;
    
    openLightbox(img.src, caption, description);
  });
});

// 閉じボタンのクリックイベント
document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);

// クリックした位置外で閉じる処理
document.querySelector('.lightbox').addEventListener('click', function(e) {
  if (e.target === this) {
    closeLightbox();
  }
});