const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('.card__actions').forEach((actions) => {
  const iconButton = actions.querySelector('.card__icon-button');
  const likeButton = actions.querySelector('.card__like-button');
  const heart = iconButton.querySelector('.like-icon');
  const buttonText = likeButton.querySelector('.button__text');
  let textTimer;

  function toggleLike() {
    const isLiked = heart.classList.toggle('is-liked');
    iconButton.setAttribute('aria-pressed', String(isLiked));

    clearTimeout(textTimer);
    textTimer = setTimeout(() => {
      buttonText.textContent = isLiked ? 'Unlike' : 'Like';
    }, reducedMotion.matches ? 0 : 500);
  }

  iconButton.addEventListener('click', toggleLike);
  likeButton.addEventListener('click', toggleLike);
});
