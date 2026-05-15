export interface IPopup {
  popupId: number;
  type: string;
  title: string;
  body: string;
  buttonText: string;
  buttonUrl: string;
  buttonEventType: 'click' | 'reward' | null;
  buttonMetadata: any;
  startDate: string;
  endDate: string;
  imageUrl: string;
  targetPages: string[];
  targetDevices: string[];
  targetCountries: string[];
  targetLanguages: string[];
  targetUserGroups: string[];
  targetLoginStatus: string[];
  closeAfter: number;
  closeOnEsc: number;
  showOnLoad: number;
  showOnClick: number;
  showOnScroll: number;
  showAfterDelay: number;
  doNotShowAgain: number;
  showOnTimeSpent: number;
  showOnExitIntent: number;
  closeOnOverlayClick: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  popupTranslations: PopupTranslation[];
}

export interface PopupTranslation {
  id: number;
  popupId: number;
  language: string;
  title: any;
  body: string;
  buttonText: any;
  createdAt: string;
  updatedAt: string;
}
