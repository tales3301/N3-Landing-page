const floatImages = document.querySelectorAll('.hover-float');

floatImages.forEach((image) => {
  image.addEventListener('mouseenter', () => {
    image.classList.add('is-floating');
  });

  image.addEventListener('mouseleave', () => {
    image.classList.remove('is-floating');
  });
});
