// Sliderns pilar: bläddrar en bild åt gången och gråar ut pilen
// när det inte går att bläddra längre åt det hållet.
(() => {
  const slider = document.querySelector('.slider');
  if (!slider) return;

  const track = slider.querySelector('.slider__track');
  const prev = slider.querySelector('.slider__arrow--prev');
  const next = slider.querySelector('.slider__arrow--next');
  if (!track || !prev || !next) return;

  const items = [...track.children];
  const padding = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;

  // Scrollposition där en viss bild ligger först i raden
  const positionOf = (item) => item.offsetLeft - padding();

  const scrollToItem = (direction) => {
    const left = track.scrollLeft;
    const positions = items.map(positionOf);
    const target = direction > 0
      ? positions.find((pos) => pos > left + 1)
      : [...positions].reverse().find((pos) => pos < left - 1);

    if (target !== undefined) {
      track.scrollTo({ left: target });
    }
  };

  const update = () => {
    const max = track.scrollWidth - track.clientWidth;
    prev.disabled = track.scrollLeft <= 1;
    next.disabled = track.scrollLeft >= max - 1;
  };

  prev.addEventListener('click', () => scrollToItem(-1));
  next.addEventListener('click', () => scrollToItem(1));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
