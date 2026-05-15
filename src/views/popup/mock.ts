export const MOCK_POPUPS = {
  popups: [
    {
      id: 'popup-1',
      type: 'lightbox',
      priority: 1,
      content: {
        title: 'Welcome!',
        subtitle: 'Sign up to stay updated',
        body: 'Join our newsletter to receive exclusive offers.',
        media: {
          type: 'image',
          url: 'https://example.com/welcome-image.jpg',
          alt: 'Welcome Image',
        },
        buttons: [
          {
            text: 'Subscribe Now',
            url: 'https://example.com/subscribe',
            style: 'primary',
            target: '_blank',
          },
        ],
      },
      behavior: {
        trigger: {
          type: 'on-load',
        },
        repeat: {
          enabled: true,
          frequency: 'daily',
        },
        dismissible: {
          enabled: true,
          closeButton: true,
        },
      },
      styles: {
        appearance: {
          backgroundColor: '#ffffff',
          textColor: '#000000',
          borderRadius: '10px',
        },
        animations: {
          entry: 'zoom-in',
          exit: 'fade-out',
        },
      },
      analytics: {
        enabled: true,
        events: {
          view: true,
          click: true,
          close: true,
        },
      },
    },
    {
      id: 'popup-2',
      type: 'exit-intent',
      priority: 2,
      content: {
        title: 'Leaving so soon?',
        body: 'Wait! Get 15% off before you go.',
        media: {
          type: 'gif',
          url: 'https://example.com/discount-animation.gif',
          alt: 'Discount Animation',
        },
        buttons: [
          {
            text: 'Claim Discount',
            url: 'https://example.com/discount',
            style: 'primary',
            target: '_blank',
          },
          {
            text: 'No, thanks',
            url: null,
            style: 'secondary',
          },
        ],
      },
      behavior: {
        trigger: {
          type: 'exit-intent',
        },
        timing: {
          delay: 1000,
          duration: 30000,
        },
        repeat: {
          enabled: false,
        },
        dismissible: {
          enabled: true,
          closeButton: true,
          clickOutside: true,
        },
      },
      styles: {
        appearance: {
          backgroundColor: '#f8f9fa',
          textColor: '#343a40',
          borderColor: '#007bff',
          borderRadius: '15px',
        },
        animations: {
          entry: 'slide-in',
          exit: 'slide-out',
        },
      },
      analytics: {
        enabled: true,
        events: {
          view: true,
          click: true,
        },
      },
    },
    {
      id: 'popup-3',
      type: 'countdown',
      priority: 3,
      content: {
        title: 'Flash Sale!',
        body: 'Limited time offer: 50% off on all items.',
        countdown: {
          enabled: true,
          endTime: '2024-12-31T23:59:59Z',
          textBefore: 'Hurry, ends in:',
          textAfter: "Don't miss out!",
        },
        buttons: [
          {
            text: 'Shop Now',
            url: 'https://example.com/sale',
            style: 'primary',
          },
        ],
      },
      behavior: {
        trigger: {
          type: 'time-delay',
          value: 5000,
        },
        repeat: {
          enabled: true,
          frequency: 'session',
        },
        dismissible: {
          enabled: true,
          closeButton: true,
        },
      },
      styles: {
        appearance: {
          backgroundColor: '#ff9800',
          textColor: '#ffffff',
          borderRadius: '8px',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
        },
        animations: {
          entry: 'fade-in',
          exit: 'zoom-out',
        },
      },
      analytics: {
        enabled: true,
        events: {
          view: true,
          click: true,
          close: true,
        },
      },
    },
    {
      id: 'popup-4',
      type: 'gamified',
      priority: 4,
      content: {
        title: 'Spin to Win!',
        body: 'Try your luck and win exciting discounts.',
        media: {
          type: 'lottie',
          url: 'https://example.com/spin-wheel.json',
          autoplay: true,
          loop: true,
        },
        buttons: [
          {
            text: 'Spin Now',
            url: 'https://example.com/spin',
            style: 'primary',
          },
        ],
      },
      behavior: {
        trigger: {
          type: 'scroll',
          value: 75,
        },
        repeat: {
          enabled: true,
          frequency: 'daily',
          maxDisplays: 1,
        },
        dismissible: {
          enabled: true,
          closeButton: true,
          clickOutside: false,
        },
      },
      styles: {
        appearance: {
          backgroundColor: '#4caf50',
          textColor: '#ffffff',
          borderRadius: '20px',
        },
        animations: {
          entry: 'zoom-in',
          exit: 'slide-out',
        },
      },
      analytics: {
        enabled: true,
        events: {
          view: true,
          click: true,
        },
      },
    },
  ],
};
