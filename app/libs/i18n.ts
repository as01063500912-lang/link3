import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// ==========================
// IMPORT ALL LANGUAGES
// ==========================

// Core
import en from '../../public/locales/en/translation.json';
import vi from '../../public/locales/vi/translation.json';
import fr from '../../public/locales/fr/translation.json';
import de from '../../public/locales/de/translation.json';
import es from '../../public/locales/es/translation.json';
import pt from '../../public/locales/pt/translation.json';
import it from '../../public/locales/it/translation.json';
import ru from '../../public/locales/ru/translation.json';

// East Asia
import ja from '../../public/locales/ja/translation.json';
import ko from '../../public/locales/ko/translation.json';
import zh from '../../public/locales/zh/translation.json';
import zhTW from '../../public/locales/zh-TW/translation.json';
import zhHK from '../../public/locales/zh-HK/translation.json';

// Southeast Asia
import th from '../../public/locales/th/translation.json';
import vi from '../../public/locales/vi/translation.json';
import ms from '../../public/locales/ms/translation.json';
import id from '../../public/locales/id/translation.json';
import fil from '../../public/locales/fil/translation.json';

// Middle East
import ar from '../../public/locales/ar/translation.json';
import he from '../../public/locales/he/translation.json';
import fa from '../../public/locales/fa/translation.json';
import ur from '../../public/locales/ur/translation.json';

// Europe
import nl from '../../public/locales/nl/translation.json';
import pl from '../../public/locales/pl/translation.json';
import sv from '../../public/locales/sv/translation.json';
import da from '../../public/locales/da/translation.json';
import no from '../../public/locales/no/translation.json';
import fi from '../../public/locales/fi/translation.json';
import el from '../../public/locales/el/translation.json';
import cs from '../../public/locales/cs/translation.json';
import sk from '../../public/locales/sk/translation.json';
import hu from '../../public/locales/hu/translation.json';
import ro from '../../public/locales/ro/translation.json';
import bg from '../../public/locales/bg/translation.json';
import hr from '../../public/locales/hr/translation.json';
import sl from '../../public/locales/sl/translation.json';
import sr from '../../public/locales/sr/translation.json';
import uk from '../../public/locales/uk/translation.json';
import be from '../../public/locales/be/translation.json';
import lt from '../../public/locales/lt/translation.json';
import lv from '../../public/locales/lv/translation.json';
import et from '../../public/locales/et/translation.json';
import is from '../../public/locales/is/translation.json';

// South Asia
import hi from '../../public/locales/hi/translation.json';
import bn from '../../public/locales/bn/translation.json';
import ta from '../../public/locales/ta/translation.json';
import te from '../../public/locales/te/translation.json';
import kn from '../../public/locales/kn/translation.json';
import ml from '../../public/locales/ml/translation.json';
import mr from '../../public/locales/mr/translation.json';
import gu from '../../public/locales/gu/translation.json';
import pa from '../../public/locales/pa/translation.json';

// Africa
import sw from '../../public/locales/sw/translation.json';
import am from '../../public/locales/am/translation.json';
import zu from '../../public/locales/zu/translation.json';
import xh from '../../public/locales/xh/translation.json';
import af from '../../public/locales/af/translation.json';

// ==========================
// INIT
// ==========================
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en:{translation:en}, vi:{translation:vi}, fr:{translation:fr}, de:{translation:de},
      es:{translation:es}, pt:{translation:pt}, it:{translation:it}, ru:{translation:ru},

      ja:{translation:ja}, ko:{translation:ko},
      zh:{translation:zh}, 'zh-TW':{translation:zhTW}, 'zh-HK':{translation:zhHK},

      th:{translation:th}, ms:{translation:ms}, id:{translation:id}, fil:{translation:fil},

      ar:{translation:ar}, he:{translation:he}, fa:{translation:fa}, ur:{translation:ur},

      nl:{translation:nl}, pl:{translation:pl}, sv:{translation:sv}, da:{translation:da},
      no:{translation:no}, fi:{translation:fi}, el:{translation:el}, cs:{translation:cs},
      sk:{translation:sk}, hu:{translation:hu}, ro:{translation:ro}, bg:{translation:bg},
      hr:{translation:hr}, sl:{translation:sl}, sr:{translation:sr}, uk:{translation:uk},
      be:{translation:be}, lt:{translation:lt}, lv:{translation:lv}, et:{translation:et},
      is:{translation:is},

      hi:{translation:hi}, bn:{translation:bn}, ta:{translation:ta}, te:{translation:te},
      kn:{translation:kn}, ml:{translation:ml}, mr:{translation:mr}, gu:{translation:gu},
      pa:{translation:pa},

      sw:{translation:sw}, am:{translation:am}, zu:{translation:zu},
      xh:{translation:xh}, af:{translation:af},
    },

    fallbackLng: 'en',

    supportedLngs: [
      'en','vi','fr','de','es','pt','it','ru',
      'ja','ko','zh','zh-TW','zh-HK',
      'th','ms','id','fil',
      'ar','he','fa','ur',
      'nl','pl','sv','da','no','fi','el','cs','sk','hu','ro','bg','hr','sl','sr','uk','be','lt','lv','et','is',
      'hi','bn','ta','te','kn','ml','mr','gu','pa',
      'sw','am','zu','xh','af'
    ],

    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },

    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
