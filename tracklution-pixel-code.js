/** 🚨 IMPORTANT WHEN DEBUGGING 🚨
* The code below is a fully custom Tracklution implementation.
*/
const TL_TARGET = 'LS-89597563-7';
const basePayload = (event) => ({
  target: TL_TARGET,
  url: event.context?.document?.location?.href
});

window.shopifyBrowser = browser;
window.shopifyAnalytics = analytics;
window.shopifyInit = init;

/** Configure the event names and filters
 * for custom Tracklution events
 * based off Shopify standard events. */
const PRODUCTS = {
  rm1: {
    product: 'RM1',
    productType: 'motorbike',
    titleEquals: ['Maeving RM1 Single Battery', 'Maeving RM1 Dual Battery'],
  },
  rm1s: {
    product: 'RM1S',
    productType: 'motorbike',
    titleEquals: ['Maeving RM1S'],
  },
  rm1sBlackout: {
    product: 'RM1S-Blackout',
    productType: 'motorbike',
    titleEquals: ['Maeving RM1S Blackout'],
  },
  rm2: {
    product: 'RM2',
    productType: 'motorbike',
    titleEquals: ['Maeving RM2'],
  },
  motorbike: {
    productType: 'motorbike',
    productTypeEquals: 'Motorbike', // fallback for unrecognised models
  },
};

const CONFIG = {
  page_viewed: {
    rm1LP: {
      page: 'Maeving RM1 PLP',
      urls: [
        '/pages/maeving-rm1-electric-motorcycle',
        '/pages/maeving-rm1-elektromotorrad',
        '/pages/maeving-rm1-moto-electrique'
      ],
    },
    rm1sLP: {
      page: 'Maeving RM1S PLP',
      urls: [
        '/pages/maeving-rm1s-electric-motorcycle',
        '/pages/maeving-rm1s-elektromotorrad',
        '/pages/maeving-rm1s-moto-electrique'
      ],
    },
    rm1sBlackoutLP: {
      page: 'Maeving RM1S Blackout PLP',
      urls: [
        '/pages/maeving-rm1s-blackout-edition',
        '/pages/maeving-rm1s-blackout-elektromotorrad'
      ],
    },
    rm2LP: {
      page: 'Maeving RM2 PLP',
      urls: [
        '/pages/maeving-rm2-electric-motorcycle',
        '/pages/maeving-rm2-elektromotorrad',
        '/pages/maeving-rm2-moto-electrique',
      ],
    },
    testRideBooking: {
      page: 'Test Ride Booking',
      urls: [
        '/pages/test-ride-booking',
        '/pages/probefahrt-buchen',
        '/pages/reserver-un-essai-moto'
      ],
    },
    finance: {
      page: 'Finance',
      urls: [
        '/pages/finance-your-purchase',
        '/pages/finanzierung',
        '/pages/financer-votre-achat'
      ],
    },
    newRiders: {
      page: 'New Riders',
      urls: [
        '/pages/learn-to-ride-an-electric-motorcycle',
        '/pages/neue-biker',
        '/pages/nouveau-motard',
      ],
    },
  },
  product_viewed: PRODUCTS,
  product_added_to_cart: PRODUCTS,
  checkout_submitted: PRODUCTS,
  lead: {
    signUp: {
      eventName: 'CompleteRegistration',
      leadType: 'SignUp',
      formIds: [
        '31019c71-7f16-4a39-a10f-b5c66c43b716', // EN (UK and US share a form)
        '0995ac38-815f-4bb7-9386-58c22fcc46d7', // DE
        'fad666e4-dfdb-483f-8f44-a991e3874098'  // FR
      ],
      ctaIds: [
        198745321688, // UK
        96206912502,  // US
        90295249606,  // DE
        239034798296  // FR
      ],
    },
    contact: {
      eventName: 'Contact',
      leadType: 'Contact',
      formIds: [
        '6479d065-f80a-494d-968b-0fe6a6a12d6b', // UK
        'e0d19be2-b80b-4e8f-b9d2-9d3dbe5086d1', // US
        '74f39ae8-3733-4dfd-a73b-045fa42cf0cc', // DE
        '3091e91e-e765-4e2f-920a-163154079e77', // FR
      ],
      ctaIds: [],
    },
    finance: {
      eventName: 'Lead',
      leadType: 'Finance',
      formIds: [], // uses the generic contact form
      ctaIds: [
        353371786459, // UK
        353371788511, // US
        353371800788, // DE
        353371788513, // FR
        
        402310155508, // UK 0% finance
        416532738275, // FR 0% finance
      ],
    },
    newRider: {
      eventName: 'Lead',
      leadType: 'NewRider',
      formIds: [
        'a8ba75b0-a0bc-4537-b4de-58f7b7fd4cbd', // UK
        '9cb361f9-d790-4195-960c-9bf1e54c4ce9', // US
        '602cd137-4cdc-4f7d-879e-c9d8d7c490ab', // DE
        '5c130238-7842-4116-970b-aa38a298c0de'  // FR
      ],
      ctaIds: [
        93437119470,  // UK
        105240040180, // US
        214761191656, // DE
        209487951037  // FR
      ],
    },
    savedCart: {
      eventName: 'Lead',
      leadType: 'SavedCart',
      formIds: [
        '58e68e96-695f-4eb5-87e8-67b3e0d68eab', // UK
        '071821ed-9f6c-4391-892f-3822c51e852f', // US
        '69f06fbe-af0c-4c3e-b211-b60209d0315a', // DE
        '5e7e92e0-0dd7-402b-9075-54587f0b1e43'  // FR
      ],
      ctaIds: [],
    },
    applyForFinance: {
      eventName: 'Lead',
      leadType: 'ApplyForFinance',
      formIds: [
        '109bbf74-ccae-45c7-a7a7-fad199db1be8', // UK
        'ab0bc499-5809-4e42-8757-b14acf29c5ec', // DE
        'a959a3df-db03-4e59-8d2d-19a4e13f6c22'  // FR
      ],
      ctaIds: [],
    },
  },
};

!function(t,l,r,o,c,k,s)
{if(t.tlq)return;c=t.tlq=function(){c.callMethod?
  c.callMethod(arguments):c.queue.push(arguments)};
  if(!t._tlq)t._tlq=c;c.push=c;c.loaded=!0;c.version='1.0';c.src=o;
  c.queue=[];k=l.createElement(r);k.async=!0;c.pd = false;c.tools = null;
  k.src=o;s=l.getElementsByTagName(r)[0];
  s.parentNode.insertBefore(k,s);k.onerror=function(){
  o='https://main-87776.trlution.com/js/script-dynamic.js?version=1777539208042';
  t._tlq.src=o;k=l.createElement(r);k.async=!0;k.src=o;
  s.parentNode.insertBefore(k, s)
}}(window,document,'script',
  'https://tralut.maeving.com/js/script-dynamic.js?version=1777539208042');

(async () => {
  const staffCookie = await browser.cookie.get('internal_staff_flag');
  const isStaff = !!staffCookie; 

  if(isStaff) {
    console.log('Staff traffic blocked');
    return;
  }
  
  analytics.subscribe('page_viewed', (event) => {
    const location = event.context?.document?.location;
    tlq('init', TL_TARGET, { url: location?.href, api: true, inject: true });
  
    const pageMatch = getPageMatch(location);
    const page = pageMatch?.page;
  
    tlq('track', 'PageView', {
      target: TL_TARGET,
      url: location?.href,
      ...(page && { page }),
    });
  });
  
  analytics.subscribe('product_viewed', (event) => {
    const productVariant = event.data?.productVariant;
    const productMeta = getProductMeta(productVariant?.product, CONFIG.product_viewed);
    const item = buildItemFromVariant(productVariant);
  
    tlq('track', 'ViewContent', {
      ...basePayload(event),
      ...productMeta,
      items: [item],
    });
  });
  
  analytics.subscribe('product_added_to_cart', (event) => {
    const cartLine = event.data?.cartLine;
    const productVariant = cartLine?.merchandise;
    const productMeta = getProductMeta(productVariant?.product, CONFIG.product_added_to_cart);
    const item = buildItemFromVariant(productVariant);
  
    tlq('track', 'AddToCart', {
      ...basePayload(event),
      ...productMeta,
      items: [item],
    });
  });
  
  analytics.subscribe('payment_info_submitted', (event) => {
    tlq('track', 'AddPaymentInfo', {
      ...basePayload(event),
    });
  
    tlq('set', 'ContactInfo', {
      ...basePayload(event),
      ...buildContactInfo(event),
    });
  });
  
  analytics.subscribe('checkout_started', (event) => {
    const lineItems = (event.data?.checkout?.lineItems || []).map(buildItemFromCheckoutLineItem);
  
    tlq('track', 'InitiateCheckout', {
      ...basePayload(event),
      ...getShippingInfo(event.data?.checkout),
      tax: event.data?.checkout?.totalTax?.amount,
      items: lineItems,
    });
  });
  
  analytics.subscribe('checkout_completed', (event) => {
    handleCheckoutEvent(event, 'Purchase')
  });
  
  analytics.subscribe('checkout_contact_info_submitted', (event) => {
    handleCheckoutEvent(event, 'AddContactInfo')
  });
  
  analytics.subscribe('checkout_shipping_info_submitted', (event) => {
    handleCheckoutEvent(event, 'AddShippingInfo')
  });
  
  api.customerPrivacy.subscribe('visitorConsentCollected', (event) => {
    tlq('set', 'Consent', {
      target: TL_TARGET,
      marketingConsent: event.customerPrivacy?.marketingAllowed ? 'granted' : 'denied',
      analyticsConsent: event.customerPrivacy?.analyticsProcessingAllowed ? 'granted' : 'denied',
      preferences: event.customerPrivacy?.preferencesProcessingAllowed ? 'granted' : 'denied',
      saleOfData: event.customerPrivacy?.saleOfDataAllowed ? 'granted' : 'denied',
      consentSource: 'shopify'
    });
  })
  
  /* CUSTOM EVENTS */
  // Track HubSpot leads
  analytics.subscribe('lead', (event) => {
    const customData = event.customData || {};
    const formId = customData.formId;
    const ctaId = customData.ctaId != null ? Number(customData.ctaId) : null; // Normalize HubSpot CTA IDs to numbers for config matching
  
    // 1. Set ContactInfo
    tlq('set', 'ContactInfo', {
      ...basePayload(event),
      ...buildContactInfo(event, customData),
    });
  
    // 2. Append additional data, if properties exist in customData
    const extraData = {
      ...(customData.battery_type != null && {
        bikeModel: customData.battery_type
      }),
      ...(customData.cbt_or_motorcycle_licence_prior_to_purchase != null && {
        rider: customData.cbt_or_motorcycle_licence_prior_to_purchase
      }),
    };
  
    // 3. Find config match
    const leadMatch = findLeadMatch(formId, ctaId);
  
    // 4. Send a single event — specific if matched, generic otherwise
    tlq('track', leadMatch?.eventName ?? 'Lead', {
      ...basePayload(event),
      ...extraData,
      ...(leadMatch?.leadType != null && { leadType: leadMatch.leadType }),
    });
  });
  
  
  // Track test ride bookings
  analytics.subscribe('booking_test_ride', (event) => {
    const customData = event.customData || {};
  
    // Set contact info
    tlq('set', 'ContactInfo', {
      ...basePayload(event),
      ...buildContactInfo(event, customData),
    });
  
    // Tracking event sent server-side
  
    // Tracking event also sent browser-side
    // (at least for now, to allow for easier debugging and validation in Tracklution)
    tlq('track', 'Schedule', {
      ...basePayload(event),
      ...customData
    });
  });
  
  
  // Track US/Ekho checkouts
  /*
  analytics.subscribe('checkout_started_ekho', (event) => {
    tlq('track', 'InitiateCheckout', {
      ...basePayload(event),
    });
  
    tlq('set', 'ContactInfo', {
      ...basePayload(event),
      externalId: event.customData.checkoutUrl
    });
  });
  */  
})()

// HELPER FUNCTIONS
function matchProductToCfg(cfg, product) {
  // Matching is dependent on the order in the CONFIG object.
  // If both titleEquals and productTypeEquals are present, a match on either will return true.
  const titleMatch = Array.isArray(cfg.titleEquals) && cfg.titleEquals.includes(product?.untranslatedTitle);
  const typeMatch = cfg.productTypeEquals && product?.type === cfg.productTypeEquals;
  return titleMatch || typeMatch;
}

function getPageMatch(location) {
  return Object.values(CONFIG.page_viewed).find((cfg) =>
    cfg.urls?.some((u) => location?.pathname?.includes(u))
  ) || null;
}

function getProductMeta(product, group) {
  const matches = Object.values(PRODUCTS).filter((cfg) =>
    matchProductToCfg(cfg, product)
  );

  const meta = {};

  for (const cfg of matches) {
    if (cfg.product && !meta.product) meta.product = cfg.product;
    if (cfg.productType && !meta.productType) meta.productType = cfg.productType;
  }

  return meta;
}

function getCheckoutMeta(lineItems, group) {
  const matchedConfigs = [];

  for (const lineItem of lineItems || []) {
    const product = lineItem?.variant?.product;

    for (const cfg of Object.values(group || {})) {
      if (matchProductToCfg(cfg, product)) {
        matchedConfigs.push(cfg);
      }
    }
  }

  const productValues = [...new Set(
    matchedConfigs.map((cfg) => cfg.product).filter(Boolean)
  )];

  const productTypeValues = [...new Set(
    matchedConfigs.map((cfg) => cfg.productType).filter(Boolean)
  )];

  const meta = {};

  if (productValues.length === 1) meta.product = productValues[0];
  if (productTypeValues.length === 1) meta.productType = productTypeValues[0];

  return meta;
}

function getPurchasePayload(event, lineItems, extra = {}) {
  return {
    ...extra,
    currency: event.data?.checkout?.currencyCode,
    value: event.data?.checkout?.totalPrice?.amount,
    tax: event.data?.checkout?.totalTax?.amount,
    ...getShippingInfo(event.data?.checkout),
    items: lineItems,
  };
}

function findLeadMatch(formId, ctaId) {
  if (!formId && !ctaId) return null;
  return Object.values(CONFIG.lead).find((cfg) =>
    (formId && cfg.formIds?.includes(formId)) ||
    (ctaId && cfg.ctaIds?.includes(ctaId))
  );
}

function buildItemFromVariant(productVariant) {
  return {
    item_id: productVariant?.sku,
    item_name: productVariant?.product?.title,
    item_variant: productVariant?.title,
    item_brand: productVariant?.product?.vendor,
    sku: productVariant?.sku,
    variant_id: productVariant?.id,
    product_id: productVariant?.product?.id,
    price: productVariant?.price?.amount,
    currency: productVariant?.price?.currencyCode,
  };
}

function buildItemFromCheckoutLineItem(checkoutLineItem) {
  return {
    item_id: checkoutLineItem?.variant?.sku,
    item_name: checkoutLineItem?.title,
    item_variant: checkoutLineItem?.variant?.title,
    item_brand: checkoutLineItem?.variant?.product?.vendor,
    sku: checkoutLineItem?.variant?.sku,
    variant_id: checkoutLineItem?.variant?.id,
    product_id: checkoutLineItem?.variant?.product?.id,
    price: checkoutLineItem?.variant?.price?.amount,
    currency: checkoutLineItem?.variant?.price?.currencyCode,
    quantity: checkoutLineItem?.quantity,
  };
}

function getShippingInfo(checkout) {
  const shippingAmount = checkout?.shippingLine?.price?.amount;
  const shippingTitle = checkout?.shippingLine?.title ||
                        checkout?.delivery?.selectedDeliveryOptions?.[0]?.title || null;

  const result = {};
  if (shippingAmount != null) result.shipping = shippingAmount;
  if (shippingTitle != null) result.shippingTitle = shippingTitle;

  return result;
}

function buildContactInfo(event, customData = {}) {
  const billingAddress = event.data?.checkout?.billingAddress;

  return {
    email: customData.email || event.data?.checkout?.email,
    phoneNumber: customData.phoneNumber || event.data?.checkout?.phone || billingAddress?.phone,
    firstName: customData.firstName || customData.firstname || billingAddress?.firstName,
    lastName: customData.lastName || customData.lastname || billingAddress?.lastName,
    address: billingAddress?.address1,
    postCode: billingAddress?.zip,
    city: billingAddress?.city,
    country: billingAddress?.country,
    isFirstOrder: event.data?.checkout?.order?.customer?.isFirstOrder,
    ...(event?.data?.checkout?.order?.id && { externalId: event.data.checkout.order.id }),
  };
}

function handleCheckoutEvent(event, eventName){
  const lineItems = (event.data?.checkout?.lineItems || []).map(buildItemFromCheckoutLineItem);
  
  const checkoutMeta = getCheckoutMeta(
    event.data?.checkout?.lineItems,
    CONFIG.checkout_submitted
  );
  
  tlq('track', eventName, {
    ...basePayload(event),
    ...getPurchasePayload(event, lineItems, checkoutMeta)
  });
  
  tlq('set', 'ContactInfo', {
    ...basePayload(event),
    ...buildContactInfo(event),
  });
}