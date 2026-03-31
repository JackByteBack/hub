/* =============================================
   TCET Unofficial Hub - Custom Scripts
   Android-Optimised Build
   ============================================= */

/* =============================================
   ANDROID FIX A & E: Centralized Scroll-Driven Video Manager
   - Ensures only ONE video plays at a time
   - Auto-plays when entering viewport
   - Pauses immediately when leaving viewport (no background playing)
   - Overrides native play() to prevent GSAP/inline scripts from bypassing
   ============================================= */
(function initVideoManager() {
  var _nativePlay = HTMLVideoElement.prototype.play;
  var _nativePause = HTMLVideoElement.prototype.pause;
  
  var activeVideo = null;
  
  var viewportObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      
      if (entry.isIntersecting) {
        // Pause previously active video if it's different (only ONE plays)
        if (activeVideo && activeVideo !== video) {
          _nativePause.call(activeVideo);
        }
        activeVideo = video;
        // Play current video safely
        var playPromise = _nativePlay.call(video);
        if (playPromise !== undefined) {
          playPromise.catch(function () {});
        }
      } else {
        // Immediately pause when leaving viewport
        if (!video.paused) {
          _nativePause.call(video);
        }
        if (activeVideo === video) {
          activeVideo = null;
        }
      }
    });
  }, { 
    threshold: 0.1,
    rootMargin: "0px 0px"
  });

  // Intercept all programmatic play() calls (e.g., from GSAP or Apple scripts)
  HTMLVideoElement.prototype.play = function () {
    var video = this;
    var rect = video.getBoundingClientRect();
    var inViewport = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (inViewport) {
      if (activeVideo && activeVideo !== video) {
        _nativePause.call(activeVideo);
      }
      activeVideo = video;
      return _nativePlay.call(video);
    }
    
    // If not in viewport, defer playing to the IntersectionObserver
    viewportObserver.observe(video);
    return Promise.resolve();
  };

  function setupVideos() {
    var videos = document.querySelectorAll('video');
    videos.forEach(function (video) {
      // GPU-accelerated rendering mapping 
      video.style.transform = 'translateZ(0)';
      video.style.willChange = 'transform, opacity';
      
      // Stop native autoplay behavior
      if (video.hasAttribute('autoplay')) {
        video.removeAttribute('autoplay');
      }
      
      // Enforce lazy loading for all but the hero video
      if (!video.closest('.section-hero')) {
        video.preload = 'none';
      }
      
      viewportObserver.observe(video);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupVideos);
  } else {
    setupVideos();
  }
})();

/* =============================================
   ANDROID FIX B: Lazy-load images that missed
   the loading="lazy" attribute.
   Runs once on DOMContentLoaded and observes
   every img below the fold.
   ============================================= */
(function initLazyImages() {
  if (!('IntersectionObserver' in window)) return; // old Android fallback — browser loads normally

  function lazyLoadImages() {
    // Target images that don't already have lazy loading
    var imgs = document.querySelectorAll('img:not([loading])');
    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var img = entry.target;
          img.loading = 'lazy';
          img.decoding = 'async';
          obs.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    imgs.forEach(function (img) {
      // Skip the hero image — it should always load eagerly
      if (!img.closest('.section-hero')) {
        observer.observe(img);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', lazyLoadImages);
  } else {
    lazyLoadImages();
  }
})();

/* =============================================
   ANDROID FIX C: Strict Section Animation Manager
   - Freezes off-screen animations immediately
   - Limits active animations to what matters
   - Improves Android GPU performance
   ============================================= */
(function initSectionManager() {
  function observeSections() {
    var sections = document.querySelectorAll('section, [class*="section-"]');
    if (!sections.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('animations-paused');
        } else {
          entry.target.classList.add('animations-paused');
        }
      });
    }, { threshold: 0.0, rootMargin: "200px 0px" });

    sections.forEach(function (section) {
      observer.observe(section);
      if (!section.classList.contains('animations-paused')) {
        section.classList.add('animations-paused');
      }
    });
    
    // Release will-change on animated elements to free up memory
    var animated = document.querySelectorAll('.section-hero *, .section-foundation *, .section-design *');
    animated.forEach(function (el) {
      el.addEventListener('animationend', function () { el.style.willChange = 'auto'; }, { once: true, passive: true });
      el.addEventListener('transitionend', function () { el.style.willChange = 'auto'; }, { once: true, passive: true });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeSections);
  } else {
    observeSections();
  }
})();

/* =============================================
   ANDROID FIX D: Passive scroll listeners
   Android Chrome warns and drops non-passive
   scroll listeners. Ensure our own listeners
   are passive so scrolling stays on the
   compositor thread (silky smooth).
   ============================================= */
(function patchScrollListeners() {
  // Polyfill — make addEventListener default to passive for touch/wheel
  var supportsPassive = false;
  try {
    var opts = Object.defineProperty({}, 'passive', {
      get: function () { supportsPassive = true; return true; }
    });
    window.addEventListener('testPassive', null, opts);
    window.removeEventListener('testPassive', null, opts);
  } catch (e) { }

  if (supportsPassive) {
    // Override wheel and touchstart to be passive by default
    // (only affects listeners added after this runs)
    var origAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function (type, fn, options) {
      if (type === 'touchstart' || type === 'touchmove' || type === 'wheel') {
        if (typeof options === 'boolean' || options === undefined) {
          options = { passive: true, capture: typeof options === 'boolean' ? options : false };
        } else if (typeof options === 'object' && options.passive === undefined) {
          options.passive = true;
        }
      }
      return origAddEventListener.call(this, type, fn, options);
    };
  }
})();

/* --- Open Preorder Modal --- */
function openPreorderModal() {
  var modal = document.getElementById('preorder-modal');
  modal.style.display = 'flex';
}

/* --- Close Preorder Modal --- */
function closePreorderModal() {
  var modal = document.getElementById('preorder-modal');
  modal.style.display = 'none';
  document.getElementById('form-status').style.display = 'none';
}

/* --- Close modal on backdrop click --- */
document.addEventListener('DOMContentLoaded', function () {
  var modal = document.getElementById('preorder-modal');
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closePreorderModal();
    }, { passive: true });
  }

  /* --- Preorder Form Submit Handler --- */
  var form = document.getElementById('preorder-form');
  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      var name = document.getElementById('po-name').value;
      var email = document.getElementById('po-email').value;
      var statusEl = document.getElementById('form-status');
      var submitBtn = form.querySelector('.submit-btn');

      submitBtn.innerText = 'Submitting...';
      submitBtn.disabled = true;

      try {
        var res = await fetch('/api/preorder', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name, email: email })
        });

        var data = await res.json();
        statusEl.style.display = 'block';

        if (res.ok) {
          statusEl.style.color = '#34c759';
          statusEl.innerText = 'Successfully joined waitlist!';
          form.reset();
          setTimeout(closePreorderModal, 3000);
          return;
        } else {
          statusEl.style.color = '#ff3b30';
          statusEl.innerText = data.error || 'An error occurred.';
        }
      } catch (err) {
        statusEl.style.display = 'block';
        statusEl.style.color = '#ff3b30';
        statusEl.innerText = 'Network error. Please try again later.';
      }

      submitBtn.innerText = 'Submit';
      submitBtn.disabled = false;
    });
  }
});
