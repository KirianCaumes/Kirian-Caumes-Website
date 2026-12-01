export type Styles = {
  'gdpr-banner': string;
  'gdpr-banner-buttons': string;
  'gdpr-banner-content': string;
};

export type ClassNames = keyof Styles;

declare const styles: Styles;

export default styles;
