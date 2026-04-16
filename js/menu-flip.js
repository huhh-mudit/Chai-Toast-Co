/* Chai Toast Co. — Menu page-flip (turn.js)
   Initializes the flipbook responsively and wires next/prev controls.
*/
(function () {
  if (typeof jQuery === 'undefined' || !jQuery.fn.turn) return;
  const $ = jQuery;
  const $book = $('#menu-book');
  if (!$book.length) return;

  const wrap = document.querySelector('.menu-book-wrap');

  const sizeFor = () => {
    const w = wrap ? wrap.clientWidth : window.innerWidth;
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      const pageW = Math.min(w - 24, 380);
      return { width: pageW,       height: Math.round(pageW * 1.35), display: 'single' };
    }
    const bookW = Math.min(w - 48, 900);
    return { width: bookW, height: Math.round(bookW * 0.66), display: 'double' };
  };

  const init = () => {
    const s = sizeFor();
    $book.turn({
      width: s.width,
      height: s.height,
      autoCenter: true,
      gradients: true,
      acceleration: true,
      elevation: 60,
      display: s.display,
      when: {
        turned: function (e, page) {
          const total = $book.turn('pages');
          $('#menu-page-indicator').text(`Page ${page} / ${total}`);
        }
      }
    });
    $('#menu-page-indicator').text(`Page 1 / ${$book.turn('pages')}`);
  };

  // Wait for fonts/layout
  $(window).on('load', init);

  // Controls
  $('#menu-prev').on('click', () => $book.turn('previous'));
  $('#menu-next').on('click', () => $book.turn('next'));

  // Keyboard
  $(document).on('keydown', (e) => {
    if (e.key === 'ArrowLeft')  $book.turn('previous');
    if (e.key === 'ArrowRight') $book.turn('next');
  });

  // Responsive resize
  let rT = null;
  $(window).on('resize', () => {
    clearTimeout(rT);
    rT = setTimeout(() => {
      const s = sizeFor();
      $book.turn('size', s.width, s.height);
      $book.turn('display', s.display);
    }, 200);
  });
})();
