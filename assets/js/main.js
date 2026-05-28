/* ========================================
   GSAP 모션 인터랙션 정의 & Swiper 슬라이더 초기화
   ======================================== */

// GSAP 애니메이션 정의
document.addEventListener('DOMContentLoaded', function() {
    // GSAP 초기화 코드
    
    // Swiper 슬라이더 초기화
    if (typeof Swiper !== 'undefined') {
        const swiper = new Swiper('.swiper', {
            // 슬라이더 옵션 추가
        });
    }
});
