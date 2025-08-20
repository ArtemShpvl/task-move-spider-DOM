'use strict';

document.addEventListener('click', (e) => {
  const wall = document.querySelector('.wall');
  const spider = document.querySelector('.spider');

  if (!wall.contains(e.target)) return;

  const rect = wall.getBoundingClientRect();

  const clickX = e.clientX - rect.left;
  const clickY = e.clientY - rect.top;

  const spiderW = spider.offsetWidth;
  const spiderH = spider.offsetHeight;

  const wallW = wall.clientWidth;
  const wallH = wall.clientHeight;

  let x = Math.min(Math.max(clickX, spiderW / 2), wallW - spiderW / 2);
  let y = Math.min(Math.max(clickY, spiderH / 2), wallH - spiderH / 2);

  spider.style.left = (x - spiderW / 2) + 'px';
  spider.style.top  = (y - spiderH / 2) + 'px';
});
