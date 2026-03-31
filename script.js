import { v2 as cloudinary } from 'cloudinary';

/* =============================================
   TCET Unofficial Hub - Custom Scripts
   Android-Optimised Build
   ============================================= */

/* =============================================
   ANDROID FIX E: Override inline video.play()
   The entertainment section has an inline script
   that calls video.play() unconditionally on
   DOMContentLoaded — no viewport check, no
   IntersectionObserver. On Android this starts
   decoding a large MP4 before the user scrolls
   anywhere near it, causing immediate jank.
   We patch it here by wrapping play() with a
   viewport check BEFORE the inline script runs
   (script.js loads before main content).
   ============================================= */
(function patchInlineVideoPlay() {
  var _nativePlay = HTMLVideoElement.prototype.play;

  // Single shared observer — reused across all patched play() calls
  var _playObserver = null;

  function getObserver() {
    if (_playObserver) return _playObserver;
    _playObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          _nativePlay.call(entry.target).catch(function () { });
          _playObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    return _playObserver;
  }

  HTMLVideoElement.prototype.play = function () {
    var video = this;
    // If already in viewport — play immediately (normal behaviour)
    var rect = video.getBoundingClientRect();
    var inViewport = rect.top < window.innerHeight && rect.bottom > 0;
    if (inViewport) {
      return _nativePlay.call(video);
    }
    // Otherwise — defer to IntersectionObserver
    getObserver().observe(video);
    // Return a resolved promise so callers don't throw on .catch()
    return Promise.resolve();
  };
})();

/* =============================================
   ANDROID FIX A: Video viewport observer
   Pauses every autoplaying video the moment
   it leaves the viewport; resumes at 30 %.
   ============================================= */
(function initVideoObserver() {
  function observeVideos() {
    var videos = document.querySelectorAll('video');
    if (!videos.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting) {
          if (video.dataset.autoplayPaused) {
            video.play().catch(function () { });
            delete video.dataset.autoplayPaused;
          }
        } else {
          if (!video.paused) {
            video.pause();
            video.dataset.autoplayPaused = '1';
          }
        }
      });
    }, { threshold: 0.3 });

    videos.forEach(function (video) {
      if (video.hasAttribute('autoplay') || video.hasAttribute('loop')) {
        observer.observe(video);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeVideos);
  } else {
    observeVideos();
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
   ANDROID FIX C: Release will-change after
   Apple's scroll animations complete.
   Too many compositor layers = MORE lag, not less.
   We scan for animated elements and clean them up
   after the animation / transition ends.
   ============================================= */
(function cleanupWillChange() {
  document.addEventListener('DOMContentLoaded', function () {
    var animated = document.querySelectorAll(
      '.section-hero *, .section-foundation *, .section-design *'
    );
    animated.forEach(function (el) {
      el.addEventListener('animationend', function () {
        el.style.willChange = 'auto';
      }, { once: true, passive: true });
      el.addEventListener('transitionend', function () {
        el.style.willChange = 'auto';
      }, { once: true, passive: true });
    });
  });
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

// Upload, Optimize and Transform
(async function() {

    // Configuration
    cloudinary.config({ 
        cloud_name: 'dyl7nsmr6', 
        api_key: '216696842431598', 
        api_secret: '<your_api_secret>' // Click 'View API Keys' above to copy your API secret
    });
    
    // Upload an image
     const uploadResult = await cloudinary.uploader
       .upload(
           'https://res.cloudinary.com/demo/image/upload/getting-started/shoes.jpg', {
               public_id: 'shoes',
           }
       )
       .catch((error) => {
           console.log(error);
       });
    
    console.log(uploadResult);
    
    // Optimize delivery by resizing and applying auto-format and auto-quality
    const optimizeUrl = cloudinary.url('shoes', {
        fetch_format: 'auto',
        quality: 'auto'
    });
    
    console.log(optimizeUrl);
    
    // Transform the image: auto-crop to square aspect_ratio
    const autoCropUrl = cloudinary.url('shoes', {
        crop: 'auto',
        gravity: 'auto',
        width: 500,
        height: 500,
    });
    
    console.log(autoCropUrl);    
})();
