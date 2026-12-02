/**
 * Analytics and Conversion Tracking Module
 * Ready for Meta Pixel, Google Analytics 4 (GA4), and Google Tag Manager (GTM).
 * Official IDs can be supplied via window.JOTTA_CONFIG or environment variables.
 */

export const trackEvent = (eventName, params = {}) => {
  // Console debug in development
  if (process.env.NODE_ENV !== 'production') {
    console.log(`[Analytics Event] ${eventName}:`, params);
  }

  // 1. Google Tag Manager / GA4 dataLayer
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...params,
      timestamp: new Date().toISOString()
    });
  }

  // 2. Google Analytics gtag
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }

  // 3. Meta Pixel (Facebook)
  if (typeof window !== 'undefined' && typeof window.fbq === 'function') {
    if (eventName === 'submit_quote_form') {
      window.fbq('track', 'Lead', params);
    } else if (eventName === 'click_whatsapp' || eventName === 'click_phone') {
      window.fbq('trackCustom', 'ContactClick', params);
    } else {
      window.fbq('trackCustom', eventName, params);
    }
  }
};

export const trackWhatsAppClick = (context = 'geral', service = '') => {
  trackEvent('click_whatsapp', {
    contact_channel: 'whatsapp',
    context_source: context,
    service_interested: service
  });
};

export const trackPhoneClick = (context = 'geral') => {
  trackEvent('click_phone', {
    contact_channel: 'phone_call',
    context_source: context
  });
};

export const trackQuoteSubmit = (quoteData) => {
  trackEvent('submit_quote_form', {
    service: quoteData.service,
    location: quoteData.location,
    has_attachment: !!quoteData.attachmentName
  });
};

export const trackServiceView = (serviceName) => {
  trackEvent('view_service_page', {
    service_name: serviceName
  });
};
