/* ==========================================================================
   Krisha GYM — Interactive Behavior
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const scheduleGrid = document.getElementById('scheduleGrid');
  const dayButtons = document.querySelectorAll('.day-btn');
  const billingButtons = document.querySelectorAll('.billing-btn');
  const planAmounts = document.querySelectorAll('.plan-amount');
  const liftWeight = document.getElementById('liftWeight');
  const liftReps = document.getElementById('liftReps');
  const oneRmOutput = document.getElementById('oneRmOutput');
  const hypertrophyOutput = document.getElementById('hypertrophyOutput');
  const trialModal = document.getElementById('trialModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const trialForm = document.getElementById('trialForm');
  const selectedPlanInput = document.getElementById('selectedPlanInput');
  const toast = document.getElementById('toast');
  const yearSpan = document.getElementById('yearSpan');

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Sticky Header Scroll State
  const handleScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Mobile Menu Drawer
  const setDrawerOpen = (open) => {
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.contains('open');
    setDrawerOpen(!isOpen);
  });

  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  // Weekly Class Timetable Data
  const scheduleData = {
    Mon: [
      { time: '06:30 AM', name: 'Ignite HIIT Burn', coach: 'Maya Shrestha', zone: 'Turf Arena', spots: 6, intensity: 'High' },
      { time: '05:30 PM', name: 'Barbell Foundations', coach: 'Aarav Khadka', zone: 'Strength Floor', spots: 4, intensity: 'Moderate' },
      { time: '07:00 PM', name: 'Athletic Mobility Flow', coach: 'Rohan Thapa', zone: 'Recovery Studio', spots: 9, intensity: 'Low' }
    ],
    Tue: [
      { time: '07:00 AM', name: 'Upper Body Hypertrophy', coach: 'Aarav Khadka', zone: 'Strength Floor', spots: 5, intensity: 'Moderate' },
      { time: '06:00 PM', name: 'Sled & Kettlebell Engine', coach: 'Maya Shrestha', zone: 'Turf Arena', spots: 3, intensity: 'High' },
      { time: '07:30 PM', name: 'Olympic Lift Technique', coach: 'Rohan Thapa', zone: 'Platform Bay', spots: 7, intensity: 'Moderate' }
    ],
    Wed: [
      { time: '06:30 AM', name: 'Metabolic Sweat 45', coach: 'Maya Shrestha', zone: 'Turf Arena', spots: 8, intensity: 'High' },
      { time: '05:30 PM', name: 'Deadlift & Posterior Chain', coach: 'Aarav Khadka', zone: 'Strength Floor', spots: 4, intensity: 'High' },
      { time: '07:00 PM', name: 'Core & Spine Reset', coach: 'Rohan Thapa', zone: 'Recovery Studio', spots: 10, intensity: 'Low' }
    ],
    Thu: [
      { time: '07:00 AM', name: 'Lower Body Power', coach: 'Aarav Khadka', zone: 'Platform Bay', spots: 6, intensity: 'High' },
      { time: '06:00 PM', name: 'Turf Sprint Conditioning', coach: 'Maya Shrestha', zone: 'Turf Arena', spots: 5, intensity: 'High' },
      { time: '07:30 PM', name: 'Shoulder & Hip Mobility', coach: 'Rohan Thapa', zone: 'Recovery Studio', spots: 11, intensity: 'Low' }
    ],
    Fri: [
      { time: '06:30 AM', name: 'Friday Finisher Circuit', coach: 'Maya Shrestha', zone: 'Turf Arena', spots: 4, intensity: 'High' },
      { time: '05:30 PM', name: 'Bench & Arms Club', coach: 'Aarav Khadka', zone: 'Strength Floor', spots: 7, intensity: 'Moderate' },
      { time: '07:00 PM', name: 'Snatch & Clean Clinic', coach: 'Rohan Thapa', zone: 'Platform Bay', spots: 5, intensity: 'Moderate' }
    ],
    Sat: [
      { time: '08:30 AM', name: 'Team Turf Throwdown', coach: 'Maya Shrestha', zone: 'Turf Arena', spots: 6, intensity: 'High' },
      { time: '10:30 AM', name: 'Heavy Squat Saturday', coach: 'Aarav Khadka', zone: 'Strength Floor', spots: 5, intensity: 'High' },
      { time: '12:00 PM', name: 'Full-Body Decompression', coach: 'Rohan Thapa', zone: 'Recovery Studio', spots: 12, intensity: 'Low' }
    ],
    Sun: [
      { time: '09:00 AM', name: 'Zone-2 Aerobic Engine', coach: 'Maya Shrestha', zone: 'Turf Arena', spots: 9, intensity: 'Moderate' },
      { time: '11:00 AM', name: 'Mobility & Breathwork', coach: 'Rohan Thapa', zone: 'Recovery Studio', spots: 14, intensity: 'Low' },
      { time: '04:00 PM', name: 'Open Platform Coaching', coach: 'Aarav Khadka', zone: 'Platform Bay', spots: 6, intensity: 'Moderate' }
    ]
  };

  const renderSchedule = (day) => {
    const classes = scheduleData[day] || [];
    scheduleGrid.innerHTML = classes
      .map(
        (item) => `
        <article class="class-card">
          <div class="class-top">
            <span class="class-time">${item.time}</span>
            <span class="intensity-pill ${item.intensity === 'High' ? 'high' : ''}">${item.intensity} Intensity</span>
          </div>
          <h4>${item.name}</h4>
          <p class="class-coach">Coach: ${item.coach} &bull; ${item.zone}</p>
          <div class="class-footer">
            <span>${item.spots} spots left</span>
            <button type="button" class="book-slot-btn" data-class="${item.name} (${day} ${item.time})">Reserve Spot &rarr;</button>
          </div>
        </article>
      `
      )
      .join('');

    scheduleGrid.querySelectorAll('.book-slot-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal('7-Day Free Pass', `Reserve: ${btn.dataset.class}`);
      });
    });
  };

  dayButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      dayButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderSchedule(btn.dataset.day);
    });
  });

  renderSchedule('Mon');

  // Billing Frequency Toggle
  billingButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.billing;
      billingButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      planAmounts.forEach((el) => {
        el.textContent = mode === 'annual' ? el.dataset.annual : el.dataset.monthly;
      });
    });
  });

  // 1-Rep Max Calculator (Epley formula)
  const updateOneRm = () => {
    const w = Math.max(0, parseFloat(liftWeight.value) || 0);
    const r = Math.min(15, Math.max(1, parseInt(liftReps.value, 10) || 1));
    const oneRm = r === 1 ? w : w * (1 + r / 30);
    const hypertrophy = oneRm * 0.75;
    oneRmOutput.textContent = `${oneRm.toFixed(1)} kg`;
    hypertrophyOutput.textContent = `${hypertrophy.toFixed(1)} kg`;
  };

  liftWeight.addEventListener('input', updateOneRm);
  liftReps.addEventListener('input', updateOneRm);
  updateOneRm();

  // Toast Helper
  let toastTimer;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 3800);
  };

  // Modal Controls
  const openModal = (planName = '7-Day Free Pass', subtitle = '') => {
    setDrawerOpen(false);
    const exists = Array.from(selectedPlanInput.options).some((opt) => opt.value === planName);
    if (!exists && planName) {
      const customOpt = document.createElement('option');
      customOpt.value = planName;
      customOpt.textContent = planName;
      selectedPlanInput.appendChild(customOpt);
    }
    selectedPlanInput.value = planName;
    if (subtitle) {
      document.getElementById('modalSub').textContent = subtitle;
    } else {
      document.getElementById('modalSub').textContent =
        'Reserve your 7-Day Free Pass or membership consultation. Our desk team will confirm your start time.';
    }
    trialModal.classList.add('open');
    trialModal.setAttribute('aria-hidden', 'false');
    document.getElementById('memberName').focus();
  };

  const closeModal = () => {
    trialModal.classList.remove('open');
    trialModal.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('.open-trial-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(btn.dataset.plan || '7-Day Free Pass');
    });
  });

  closeModalBtn.addEventListener('click', closeModal);
  trialModal.addEventListener('click', (e) => {
    if (e.target === trialModal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && trialModal.classList.contains('open')) {
      closeModal();
    }
  });

  trialForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('memberName').value.trim();
    const plan = selectedPlanInput.value;
    closeModal();
    trialForm.reset();
    showToast(`Welcome to Krisha GYM, ${name}! Your ${plan} request is confirmed.`);
  });
});
