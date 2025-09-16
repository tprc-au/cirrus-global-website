// HubSpot tracking utilities
export const hubspotTrack = (eventName: string, properties?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any)._hsq) {
    (window as any)._hsq.push(['track', eventName, properties]);
  }
};

export const hubspotIdentify = (email: string, properties?: Record<string, any>) => {
  if (typeof window !== 'undefined' && (window as any)._hsq) {
    (window as any)._hsq.push(['identify', { email, ...properties }]);
  }
};

export const hubspotSetPath = (path: string) => {
  if (typeof window !== 'undefined' && (window as any)._hsq) {
    (window as any)._hsq.push(['setPath', path]);
  }
};

export const hubspotTrackPageView = () => {
  if (typeof window !== 'undefined' && (window as any)._hsq) {
    (window as any)._hsq.push(['trackPageView']);
  }
};
