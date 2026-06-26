import './style.css';

// ----------------------------------------------------
// GLOBAL STATE
// ----------------------------------------------------
let currentCurrency = 'USD';
let currentBilling = 'monthly';
let activeBentoIndex = 0;

// Bandwidth calculator state variables
let calcBandwidth = 50; // GB / hr
let calcThreads = 2; // parallel threads

const pricingConfig = {
  baseTiers: [19, 49, 129], // Base rates in USD
  currencies: {
    USD: { symbol: '$', tariffFactor: 1.0 },
    INR: { symbol: '₹', tariffFactor: 83.0 },
    EUR: { symbol: '€', tariffFactor: 0.92 }
  },
  billingCycles: {
    monthly: { discountFactor: 1.0 },
    annual: { discountFactor: 0.8 } // Flat 20% annual discount multiplier
  }
};

// ----------------------------------------------------
// DOM CACHE
// ----------------------------------------------------
const priceSymbol0 = document.getElementById('price-symbol-0');
const priceSymbol1 = document.getElementById('price-symbol-1');
const priceSymbol2 = document.getElementById('price-symbol-2');

const priceValue0 = document.getElementById('price-value-0');
const priceValue1 = document.getElementById('price-value-1');
const priceValue2 = document.getElementById('price-value-2');

const pricePeriod0 = document.getElementById('price-period-0');
const pricePeriod1 = document.getElementById('price-period-1');
const pricePeriod2 = document.getElementById('price-period-2');

// Calculator DOM elements
const calcValBandwidth = document.getElementById('calc-val-bandwidth');
const calcValThreads = document.getElementById('calc-val-threads');
const calcRecPlan = document.getElementById('calc-rec-plan');
const calcRecSymbol = document.getElementById('calc-rec-symbol');
const calcRecPrice = document.getElementById('calc-rec-price');
const calcCtaBtn = document.getElementById('calc-cta-btn');

// Modal DOM elements
const modalBackdrop = document.getElementById('modal-backdrop');
const modalWindow = document.getElementById('modal-window');
const modalContentArea = document.getElementById('modal-content-area');
const modalCloseBtn = document.getElementById('modal-close-btn');

// ----------------------------------------------------
// FEATURE 1: Matrix-Driven Pricing & State Isolation
// ----------------------------------------------------

/**
 * Computes calculations and updates price text nodes directly.
 */
function updatePricingUI(currency, billing) {
  const currencyInfo = pricingConfig.currencies[currency];
  const discountFactor = pricingConfig.billingCycles[billing].discountFactor;

  // Tier 1: Developer
  let price0 = pricingConfig.baseTiers[0] * currencyInfo.tariffFactor * discountFactor;
  price0 = currency === 'INR' ? Math.round(price0 / 50) * 50 : Math.round(price0);
  if (priceSymbol0) priceSymbol0.textContent = currencyInfo.symbol;
  if (priceValue0) priceValue0.textContent = price0;
  if (pricePeriod0) pricePeriod0.textContent = '/ mo';

  // Tier 2: Professional
  let price1 = pricingConfig.baseTiers[1] * currencyInfo.tariffFactor * discountFactor;
  price1 = currency === 'INR' ? Math.round(price1 / 50) * 50 : Math.round(price1);
  if (priceSymbol1) priceSymbol1.textContent = currencyInfo.symbol;
  if (priceValue1) priceValue1.textContent = price1;
  if (pricePeriod1) pricePeriod1.textContent = '/ mo';

  // Tier 3: Enterprise
  let price2 = pricingConfig.baseTiers[2] * currencyInfo.tariffFactor * discountFactor;
  price2 = currency === 'INR' ? Math.round(price2 / 50) * 50 : Math.round(price2);
  if (priceSymbol2) priceSymbol2.textContent = currencyInfo.symbol;
  if (priceValue2) priceValue2.textContent = price2;
  if (pricePeriod2) pricePeriod2.textContent = '/ mo';

  // Sync pricing estimates inside calculator
  updateCalculatorUI();
}

// Bind Pricing Switcher DOM Event Listeners
const btnMonthly = document.getElementById('billing-monthly');
const btnAnnual = document.getElementById('billing-annual');
const selectCurrency = document.getElementById('currency-select');

if (btnMonthly && btnAnnual) {
  btnMonthly.addEventListener('click', () => {
    if (currentBilling !== 'monthly') {
      currentBilling = 'monthly';
      btnMonthly.classList.add('bg-brand-accent', 'text-white');
      btnMonthly.classList.remove('text-gray-400', 'hover:text-white');
      btnAnnual.classList.remove('bg-brand-accent', 'text-white');
      btnAnnual.classList.add('text-gray-400', 'hover:text-white');
      updatePricingUI(currentCurrency, currentBilling);
    }
  });

  btnAnnual.addEventListener('click', () => {
    if (currentBilling !== 'annual') {
      currentBilling = 'annual';
      btnAnnual.classList.add('bg-brand-accent', 'text-white');
      btnAnnual.classList.remove('text-gray-400', 'hover:text-white');
      btnMonthly.classList.remove('bg-brand-accent', 'text-white');
      btnMonthly.classList.add('text-gray-400', 'hover:text-white');
      updatePricingUI(currentCurrency, currentBilling);
    }
  });
}

if (selectCurrency) {
  selectCurrency.addEventListener('change', (e) => {
    currentCurrency = e.target.value;
    updatePricingUI(currentCurrency, currentBilling);
  });
}

// ----------------------------------------------------
// Bandwidth & Throughput Cost Estimator
// ----------------------------------------------------
const rangeBandwidth = document.getElementById('bandwidth-range');
const selectThreads = document.getElementById('threads-select');

if (rangeBandwidth) {
  rangeBandwidth.addEventListener('input', (e) => {
    calcBandwidth = parseInt(e.target.value, 10);
    updateCalculatorUI();
  });
}

if (selectThreads) {
  selectThreads.addEventListener('change', (e) => {
    calcThreads = parseInt(e.target.value, 10);
    updateCalculatorUI();
  });
}

/**
 * Recalculates cost estimate based on slider + threads inputs, and recommends plans.
 */
function updateCalculatorUI() {
  if (!calcValBandwidth || !calcValThreads || !calcRecPlan || !calcRecPrice) return;

  calcValBandwidth.textContent = `${calcBandwidth} GB / hr`;
  calcValThreads.textContent = `${calcThreads} Thread${calcThreads > 1 ? 's' : ''}`;

  const baseCalculatedCost = (calcBandwidth * 0.7) + (calcThreads * 12);
  
  let matchingTier = 0; 
  let baseTierCost = pricingConfig.baseTiers[0];

  if (baseCalculatedCost > 35 && baseCalculatedCost <= 100) {
    matchingTier = 1; 
    baseTierCost = pricingConfig.baseTiers[1];
  } else if (baseCalculatedCost > 100) {
    matchingTier = 2; 
    baseTierCost = pricingConfig.baseTiers[2];
  }

  const currencyInfo = pricingConfig.currencies[currentCurrency];
  const discountFactor = pricingConfig.billingCycles[currentBilling].discountFactor;
  
  let estimatedPriceVal = baseTierCost * currencyInfo.tariffFactor * discountFactor;
  estimatedPriceVal = currentCurrency === 'INR' ? Math.round(estimatedPriceVal / 50) * 50 : Math.round(estimatedPriceVal);

  const planNames = ['Developer Plan', 'Professional Plan', 'Enterprise Plan'];
  calcRecPlan.textContent = planNames[matchingTier];
  calcRecSymbol.textContent = currencyInfo.symbol;
  calcRecPrice.textContent = estimatedPriceVal;

  if (calcCtaBtn) {
    calcCtaBtn.setAttribute('data-tier', matchingTier.toString());
  }
}

// ----------------------------------------------------
// FEATURE 2: Bento-to-Accordion with Context Lock
// ----------------------------------------------------

const bentoCards = document.querySelectorAll('.bento-card[data-index]');
const accordionItems = document.querySelectorAll('.accordion-item');

/**
 * Programmatic sync of active layout state across both Bento and Accordion containers.
 */
function setActiveIndex(index) {
  activeBentoIndex = index;

  bentoCards.forEach(card => {
    const cardIndex = parseInt(card.getAttribute('data-index'), 10);
    if (cardIndex === index) {
      card.classList.add('active-bento');
    } else {
      card.classList.remove('active-bento');
    }
  });

  accordionItems.forEach(item => {
    const itemIndex = parseInt(item.getAttribute('data-index'), 10);
    const chevron = item.querySelector('button svg');
    if (itemIndex === index) {
      item.classList.add('active');
      if (chevron) chevron.classList.add('rotate-180');
    } else {
      item.classList.remove('active');
      if (chevron) chevron.classList.remove('rotate-180');
    }
  });
}

// Bind Desktop Hover & Focus Listeners
bentoCards.forEach(card => {
  const index = parseInt(card.getAttribute('data-index'), 10);
  
  card.addEventListener('mouseenter', () => {
    setActiveIndex(index);
  });
  
  card.addEventListener('focus', () => {
    setActiveIndex(index);
  }, true);
});

// Bind Mobile Accordion Clicks
accordionItems.forEach(item => {
  const index = parseInt(item.getAttribute('data-index'), 10);
  const button = item.querySelector('button');

  if (button) {
    button.addEventListener('click', () => {
      if (item.classList.contains('active')) {
        item.classList.remove('active');
        const chevron = button.querySelector('svg');
        if (chevron) chevron.classList.remove('rotate-180');
      } else {
        setActiveIndex(index);
      }
    });
  }
});

// Context Lock Constraint: viewport resize listener
let isMobileMode = window.innerWidth < 768;

window.addEventListener('resize', () => {
  const currentModeMobile = window.innerWidth < 768;
  if (currentModeMobile !== isMobileMode) {
    isMobileMode = currentModeMobile;
    setActiveIndex(activeBentoIndex);
  }
});


// ----------------------------------------------------
// DYNAMIC BACKEND SYNC AND FETCHING
// ----------------------------------------------------

async function syncBackendData() {
  const latencyIndicator = document.querySelector('#latency-indicator strong');
  const metricsContainer = document.getElementById('hero-metrics');

  try {
    const response = await fetch('http://127.0.0.1:8000/metrics');
    if (response.ok) {
      const data = await response.json();
      
      // 1. Update API Latency on Header Nav
      if (latencyIndicator) {
        const latencyVal = data.avg_latency_ms > 0 ? data.avg_latency_ms : 9.28;
        latencyIndicator.textContent = `${latencyVal.toFixed(2)}ms`;
      }

      // 2. Update Hero Metrics Strip
      if (metricsContainer) {
        const latencyNode = metricsContainer.children[1].querySelector('.text-3xl');
        const usersNode = metricsContainer.children[3].querySelector('.text-3xl');
        const usersLabel = metricsContainer.children[3].querySelector('.text-xs');

        if (latencyNode) {
          const latencyVal = data.avg_latency_ms > 0 ? data.avg_latency_ms : 9.28;
          latencyNode.textContent = `< ${latencyVal.toFixed(1)}ms`;
        }
        if (usersNode) {
          usersNode.textContent = `${data.total_users} Active`;
          if (usersLabel) usersLabel.textContent = 'System Learners';
        }
      }
      return data;
    }
  } catch (error) {
    // Suppress console warnings since backend runs optional fallback modes
  }
  return null;
}


// ----------------------------------------------------
// Premium Interactive Signup / Checkout Modal
// ----------------------------------------------------

/**
 * Formats pricing string based on current state.
 */
function getCalculatedPriceString(tierIndex) {
  const currencyInfo = pricingConfig.currencies[currentCurrency];
  const discountFactor = pricingConfig.billingCycles[currentBilling].discountFactor;
  let price = pricingConfig.baseTiers[tierIndex] * currencyInfo.tariffFactor * discountFactor;
  price = currentCurrency === 'INR' ? Math.round(price / 50) * 50 : Math.round(price);
  return `${currencyInfo.symbol}${price}`;
}

/**
 * Dynamic content injection based on tier selected.
 */
function injectModalContent(tierIndex) {
  if (!modalContentArea) return;

  const priceString = getCalculatedPriceString(tierIndex);
  const billingPeriod = currentBilling === 'annual' ? 'billed annually' : 'billed monthly';

  if (tierIndex === 0) {
    // Developer Tier: Sign Up
    modalContentArea.innerHTML = `
      <div class="text-center">
        <div class="w-12 h-12 bg-brand-accent/15 border border-brand-accent/20 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-accent">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-white font-display">Create Developer Sandbox</h3>
        <p class="text-xs text-gray-400 mt-1">Get started with 100K free transformations/month.</p>
      </div>

      <form id="modal-form" class="space-y-4 pt-2">
        <div class="space-y-1">
          <label for="reg-email" class="text-xs font-semibold text-gray-400">Work Email</label>
          <input type="email" id="reg-email" required placeholder="alex@company.com" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent micro-transition" />
        </div>
        <div class="space-y-1">
          <label for="reg-pwd" class="text-xs font-semibold text-gray-400">Password</label>
          <input type="password" id="reg-pwd" required minlength="8" placeholder="••••••••" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent micro-transition" />
        </div>
        <div class="flex items-center space-x-2 pt-1">
          <input type="checkbox" id="reg-agree" required class="rounded border-brand-cardBorder bg-brand-dark/70 text-brand-accent focus:ring-0 cursor-pointer" />
          <label for="reg-agree" class="text-[11px] text-gray-400 cursor-pointer">I agree to the AetherFlow Sandbox usage agreement.</label>
        </div>
        <button type="submit" class="w-full bg-brand-accent hover:bg-brand-accentLight text-white font-bold py-3.5 rounded-xl text-center micro-transition text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent mt-4">
          Provision Sandbox Node
        </button>
      </form>
    `;
  } else if (tierIndex === 1) {
    // Professional Tier: Card Payment Checkout
    modalContentArea.innerHTML = `
      <div class="text-center">
        <div class="w-12 h-12 bg-brand-purple/15 border border-brand-purple/20 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-purple">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-white font-display">Upgrade to Professional</h3>
        <p class="text-xs text-gray-400 mt-1">Accelerate ingestion with 5 parallel threads.</p>
      </div>

      <div class="bg-brand-dark/60 border border-brand-cardBorder px-4 py-3.5 rounded-xl flex items-center justify-between text-sm">
        <span class="font-semibold text-gray-300">Professional Plan</span>
        <div class="text-right">
          <span class="font-extrabold text-white text-base">${priceString}</span>
          <span class="text-[10px] text-gray-500 block">${billingPeriod}</span>
        </div>
      </div>

      <form id="modal-form" class="space-y-4">
        <div class="space-y-1">
          <label for="pay-name" class="text-xs font-semibold text-gray-400">Cardholder Name</label>
          <input type="text" id="pay-name" required placeholder="Alex Rivera" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent micro-transition" />
        </div>
        
        <div class="space-y-1">
          <label for="pay-card" class="text-xs font-semibold text-gray-400">Card Number</label>
          <input type="text" id="pay-card" required maxlength="19" placeholder="4111 2222 3333 4444" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent micro-transition" />
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-1">
            <label for="pay-expiry" class="text-xs font-semibold text-gray-400">Expiry (MM/YY)</label>
            <input type="text" id="pay-expiry" required maxlength="5" placeholder="12/28" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent micro-transition" />
          </div>
          <div class="space-y-1">
            <label for="pay-cvc" class="text-xs font-semibold text-gray-400">CVC / CVV</label>
            <input type="text" id="pay-cvc" required maxlength="4" placeholder="123" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-purple focus:border-transparent micro-transition" />
          </div>
        </div>

        <button type="submit" class="w-full bg-gradient-to-r from-brand-accent to-brand-purple text-white font-bold py-3.5 rounded-xl text-center micro-transition text-sm focus:outline-none focus:ring-2 focus:ring-brand-accent mt-4">
          Authorize Secure Payment
        </button>
      </form>
    `;

    const cardInput = document.getElementById('pay-card');
    const expInput = document.getElementById('pay-expiry');
    
    if (cardInput) {
      cardInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        let formatted = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formatted.substring(0, 19);
      });
    }
    if (expInput) {
      expInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 2) {
          e.target.value = `${value.substring(0, 2)}/${value.substring(2, 4)}`;
        } else {
          e.target.value = value;
        }
      });
    }
  } else if (tierIndex === 2) {
    // Enterprise Tier: Request Demo / proposal
    modalContentArea.innerHTML = `
      <div class="text-center">
        <div class="w-12 h-12 bg-brand-pink/15 border border-brand-pink/20 rounded-full flex items-center justify-center mx-auto mb-4 text-brand-pink">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h3 class="text-xl font-bold text-white font-display">Contact Enterprise Engineering</h3>
        <p class="text-xs text-gray-400 mt-1">Configure single-tenant isolation keys & dedicated SLAs.</p>
      </div>

      <form id="modal-form" class="space-y-4 pt-2">
        <div class="grid grid-cols-2 gap-4">
          <div class="space-y-1">
            <label for="ent-name" class="text-xs font-semibold text-gray-400">Full Name</label>
            <input type="text" id="ent-name" required placeholder="Alex Rivera" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-pink focus:border-transparent micro-transition" />
          </div>
          <div class="space-y-1">
            <label for="ent-company" class="text-xs font-semibold text-gray-400">Company</label>
            <input type="text" id="ent-company" required placeholder="CloudCorp" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-pink focus:border-transparent micro-transition" />
          </div>
        </div>

        <div class="space-y-1">
          <label for="ent-email" class="text-xs font-semibold text-gray-400">Corporate Email</label>
          <input type="email" id="ent-email" required placeholder="alex@company.com" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-white text-sm rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-pink focus:border-transparent micro-transition" />
        </div>

        <div class="space-y-1">
          <label for="ent-vol" class="text-xs font-semibold text-gray-400">Estimated Throughput</label>
          <select id="ent-vol" class="w-full bg-brand-dark/70 border border-brand-cardBorder text-gray-200 text-sm font-semibold rounded-xl px-4 py-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-pink micro-transition">
            <option value="1">100 GB - 1 TB per hour</option>
            <option value="5">1 TB - 10 TB per hour</option>
            <option value="10">10 TB+ per hour (Dedicated SLA)</option>
          </select>
        </div>

        <button type="submit" class="w-full bg-brand-pink hover:bg-brand-pink/80 text-white font-bold py-3.5 rounded-xl text-center micro-transition text-sm focus:outline-none focus:ring-2 focus:ring-brand-pink mt-4">
          Submit Dedicated Cluster Request
        </button>
      </form>
    `;
  }

  // Bind Form Submit Action
  const form = document.getElementById('modal-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      runSubmitOrchestration(tierIndex);
    });
  }
}

/**
 * Handles payment or sign-up loader and outputs a dynamic confirmation.
 */
function runSubmitOrchestration(tierIndex) {
  if (!modalContentArea) return;

  const loaders = [
    'Provisioning isolated sandbox workspace...',
    'Verifying sandbox authentication keys...',
    'Contacting cluster agent node...'
  ];

  if (tierIndex === 1) {
    loaders[0] = 'Processing payment transaction...';
    loaders[1] = 'Assigning 5 parallel ingestion threads...';
  } else if (tierIndex === 2) {
    loaders[0] = 'Registering corporation endpoints...';
    loaders[1] = 'Submitting architectural requirements to sales engineering...';
  }

  // 1. Show loading spinner
  modalContentArea.innerHTML = `
    <div class="py-12 flex flex-col items-center justify-center space-y-6">
      <div class="relative w-14 h-14">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-20"></span>
        <div class="w-14 h-14 rounded-full border-4 border-brand-cardBorder border-t-brand-accent animate-spin"></div>
      </div>
      <div class="text-center space-y-2">
        <p class="text-sm font-bold text-white" id="modal-load-msg">${loaders[0]}</p>
        <p class="text-xs text-gray-500">Operation isolation timeline: &lt; 1500ms</p>
      </div>
    </div>
  `;

  const loadMsgNode = document.getElementById('modal-load-msg');

  // Staggered loading messages
  setTimeout(() => {
    if (loadMsgNode) loadMsgNode.textContent = loaders[1];
  }, 700);

  setTimeout(() => {
    if (loadMsgNode) loadMsgNode.textContent = loaders[2];
  }, 1200);

  // 2. Render Checkmark and success state
  setTimeout(() => {
    let successTitle = 'Sandbox Cluster Ready';
    let successDesc = 'Your isolated Developer Workspace has been created. Validation keys were dispatched to your email address.';
    let accentClass = 'text-brand-emerald';
    let pulseBg = 'bg-brand-emerald/15';
    let borderAccent = 'border-brand-emerald/20';

    if (tierIndex === 1) {
      successTitle = 'Pro Plan Activated';
      successDesc = 'Payment authorized successfully! Your API bandwidth cap has been lifted. Ingestion latency averages 1.2ms.';
      accentClass = 'text-brand-purple';
      pulseBg = 'bg-brand-purple/15';
      borderAccent = 'border-brand-purple/20';
    } else if (tierIndex === 2) {
      successTitle = 'Proposal Submitted';
      successDesc = 'Enterprise engineering request registered. A cloud architect will contact you within 2 business hours to configure keys.';
      accentClass = 'text-brand-pink';
      pulseBg = 'bg-brand-pink/15';
      borderAccent = 'border-brand-pink/20';
    }

    modalContentArea.innerHTML = `
      <div class="py-6 text-center space-y-5">
        <div class="w-16 h-16 ${pulseBg} border ${borderAccent} rounded-full flex items-center justify-center mx-auto text-white">
          <svg class="w-8 h-8 ${accentClass} animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        
        <div class="space-y-2">
          <h3 class="text-2xl font-bold text-white font-display">${successTitle}</h3>
          <p class="text-sm text-gray-400 max-w-sm mx-auto leading-relaxed">${successDesc}</p>
        </div>
        
        <p class="text-[10px] text-gray-500 pt-2">Closing dialog window automatically...</p>
      </div>
    `;

    setTimeout(() => {
      closeModal();
    }, 3200);

  }, 1600);
}

/**
 * Open Modal window with smooth transition.
 */
function openModal(tierIndex) {
  if (!modalBackdrop || !modalWindow) return;

  injectModalContent(tierIndex);

  modalBackdrop.classList.remove('hidden');
  
  // Force layout reflow before opacity transitions
  void modalBackdrop.offsetHeight;

  modalBackdrop.style.opacity = '1';
  modalWindow.style.transform = 'scale(1)';
}

/**
 * Close Modal window with smooth fade-out.
 */
function closeModal() {
  if (!modalBackdrop || !modalWindow) return;

  modalBackdrop.style.opacity = '0';
  modalWindow.style.transform = 'scale(0.95)';

  setTimeout(() => {
    modalBackdrop.classList.add('hidden');
  }, 300);
}

// Bind Modal Open buttons dynamically
function bindModalTriggers() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-modal-btn');
    if (btn) {
      const tierIndex = parseInt(btn.getAttribute('data-tier') || '0', 10);
      openModal(tierIndex);
    }
  });
}

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', closeModal);
}

if (modalBackdrop) {
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      closeModal();
    }
  });
}

// Close modal on Escape keypress
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalBackdrop && !modalBackdrop.classList.contains('hidden')) {
    closeModal();
  }
});


// ----------------------------------------------------
// NEW FEATURE: Live Streaming Ingestion Terminal
// ----------------------------------------------------

const mockLogs = [
  { text: '[api] GET /metrics latency=9.3ms status=200', type: 'system' },
  { text: '[agent] Polled S3 feed (aetherflow-bucket) -> 45 new JSON schemas', type: 'system' },
  { text: '[agent] Corrected mismatch key "user_addr" to string format', type: 'accent' },
  { text: '[transform] Successfully compiled 232,000 logs (Threads: 5)', type: 'emerald' },
  { text: '[security] Decrypted database feedback payload with AES-256 GCM', type: 'pink' },
  { text: '[api] POST /feedback user_id=12400445 latency=2.2ms status=201', type: 'system' },
  { text: '[cache] Evading memory leaks. Cache invalidated for user session 433A', type: 'purple' },
  { text: '[system] Average latency down to 1.14ms. Thread health: excellent', type: 'emerald' },
  { text: '[api] GET /recommendations simulated_skills=React,FastAPI status=200', type: 'system' },
  { text: '[agent] Synced Cosine user similarity indices to memory cache', type: 'purple' }
];

function runTerminalSimulation() {
  let logIndex = 0;

  setInterval(async () => {
    // Sync backend metrics first
    const data = await syncBackendData();
    
    const screen = document.getElementById('terminal-screen');
    if (!screen) return;

    const log = mockLogs[logIndex];
    const logNode = document.createElement('div');
    
    let colorClass = 'text-gray-400';
    if (log.type === 'accent') colorClass = 'text-brand-accent';
    if (log.type === 'purple') colorClass = 'text-brand-purple';
    if (log.type === 'emerald') colorClass = 'text-brand-emerald';
    if (log.type === 'pink') colorClass = 'text-brand-pink font-semibold';
    if (log.type === 'system') colorClass = 'text-gray-500';

    let logText = log.text;
    
    // Inject real backend metrics if available
    if (data) {
      if (logIndex === 0) {
        logText = `[api] GET /metrics latency=${data.avg_latency_ms > 0 ? data.avg_latency_ms : 9.28}ms status=200`;
      } else if (logIndex === 3) {
        logText = `[transform] Evaluated users: ${data.evaluated_users} | Precision@5: ${(data.precision_at_5 * 100).toFixed(1)}%`;
        colorClass = 'text-brand-emerald font-semibold';
      } else if (logIndex === 7) {
        logText = `[system] SQLite database health check: OK | Users: ${data.total_users} | Items: ${data.total_contents}`;
        colorClass = 'text-brand-emerald';
      }
    }

    const timestamp = new Date().toISOString().split('T')[1].substring(0, 8);
    logNode.className = `${colorClass} transition-opacity duration-300 opacity-0`;
    logNode.innerHTML = `<span class="text-gray-600 select-none">${timestamp}</span> ${logText}`;

    screen.appendChild(logNode);
    
    // Animate opacity entry
    setTimeout(() => {
      logNode.classList.remove('opacity-0');
    }, 50);

    // Limit screen complexity to avoid performance lag
    while (screen.children.length > 35) {
      screen.removeChild(screen.firstChild);
    }

    // Smooth scroll console container
    screen.scrollTo({
      top: screen.scrollHeight,
      behavior: 'smooth'
    });

    logIndex = (logIndex + 1) % mockLogs.length;
  }, 2400);
}


// ----------------------------------------------------
// INITIAL LOADING ORCHESTRATION & PAGE BOOT
// ----------------------------------------------------

window.addEventListener('DOMContentLoaded', () => {
  // 1. Run top progress loader bar sequence
  const loaderBar = document.getElementById('loader-bar');
  if (loaderBar) {
    loaderBar.style.width = '40%';
    setTimeout(() => {
      loaderBar.style.width = '100%';
      setTimeout(() => {
        loaderBar.style.opacity = '0';
        setTimeout(() => {
          loaderBar.style.display = 'none';
        }, 150);
      }, 150);
    }, 150);
  }

  // 2. Set default active items
  setActiveIndex(0);

  // 3. Initialize pricing calculations
  updatePricingUI('USD', 'monthly');

  // 4. Bind dynamic modal click handlers
  bindModalTriggers();

  // 5. Start live console log simulator and backend sync
  runTerminalSimulation();
});
