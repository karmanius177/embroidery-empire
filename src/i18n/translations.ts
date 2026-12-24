import type { Locale } from '../config/formEndpoint';

export interface DeliverablePill {
  serviceId: string;
  title: string;
  meta: string;
}

export interface ProcessStepItem {
  num: string;
  title: string;
  desc: string;
}

export interface PortfolioWorkItem {
  image: string;
  alt: string;
  title: string;
  description: string;
}

export interface ProofMetricItem {
  value: string;
  label: string;
}

export interface ClientLogoItem {
  name: string;
  src: string;
}

export interface ReviewItem {
  quote: string;
  context: string;
  time: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface TranslationBundle {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  brandName: string;
  header: {
    cta: string;
    langAria: string;
    themeAria: string;
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    navPortfolio: string;
    navReviews: string;
    navFaq: string;
    navContacts: string;
    menuAria: string;
    skipToContent: string;
  };
  scene: {
    orbitHint: string;
    credit: string;
    beat1: {
      title: string;
      lead: string;
      cta: string;
      trustStrip: string[];
      tagLabel: string;
      tagValue: string;
    };
    beat2: {
      title: string;
      lead: string;
      tagLabel: string;
      tagValue: string;
      items: DeliverablePill[];
    };
    beat3: {
      title: string;
      lead: string;
      cta: string;
      tagLabel: string;
      tagValue: string;
      steps: ProcessStepItem[];
    };
  };
  portfolio: {
    title: string;
    subtitle: string;
    itemCta: string;
    items: PortfolioWorkItem[];
  };
  proof: {
    title: string;
    metrics: ProofMetricItem[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  reviews: {
    title: string;
    subtitle: string;
    googleBadge: string;
    prevAria: string;
    nextAria: string;
    items: ReviewItem[];
  };
  clients: {
    title: string;
    subtitle: string;
  };
  faq: {
    title: string;
    items: FaqItem[];
  };
  form: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneError: string;
    commentLabel: string;
    commentPlaceholder: string;
    fileLabel: string;
    fileDropPrompt: string;
    fileDropHint: string;
    fileTooLarge: string;
    fileRemoveAria: string;
    submitBtn: string;
    submittingBtn: string;
    reassuranceNote: string;
    directMessengerPrompt: string;
    successTitle: string;
    successText: string;
    referenceLabel: string;
    resetBtn: string;
    errorBanner: string;
    directTitle: string;
    directLead: string;
    openModalBtn: string;
    closeAria: string;
    addressValue: string;
    openMapLink: string;
    locationsValue: string;
    hoursValue: string;
  };
  footer: {
    rights: string;
    city: string;
  };
  mobileBar: {
    quoteBtn: string;
    callAria: string;
    tgAria: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  uk: {
    meta: {
      title: 'Машинна вишивка на замовлення у Києві — Імперія Вишивки',
      description:
        'Машинна вишивка на одязі, крої та шеврони з лазерною обрізкою. Безкоштовна візуалізація за 15 хв у робочий час. Опт від 10 шт, доставка по Україні.',
      ogLocale: 'uk_UA',
    },
    brandName: 'Імперія Вишивки',
    header: {
      cta: 'Розрахувати вартість',
      langAria: 'Вибір мови сайту',
      themeAria: 'Тема оформлення',
      themeSystem: 'Системна',
      themeLight: 'Світла',
      themeDark: 'Темна',
      navPortfolio: 'Роботи',
      navReviews: 'Відгуки',
      navFaq: 'Запитання',
      navContacts: 'Контакти',
      menuAria: 'Меню навігації',
      skipToContent: 'Перейти до вмісту',
    },
    scene: {
      orbitHint: 'Гортайте вниз',
      credit: 'Фото: Ridni Store',
      beat1: {
        title: 'Замовити вишивку онлайн',
        lead: 'Нашивки та шеврони, вишивка на одязі й пошиття з вишивкою з доставкою по Україні. Безкоштовно покажемо візуалізацію та назвемо ціну за 15 хвилин у робочий час.',
        cta: 'Замовити візуалізацію',
        trustStrip: ['Візуалізація за 15 хв', 'Опт від 10 шт', 'Доставка по Україні'],
        tagLabel: 'Візуалізація',
        tagValue: 'Безкоштовно за 15 хв',
      },
      beat2: {
        title: 'Що ми вишиваємо',
        lead: 'Вишиваємо на ваших речах або підбираємо одяг із нашого каталогу — худі, футболки, поло, кепки, рюкзаки, рушники та халати.',
        tagLabel: 'Тиражі',
        tagValue: 'Від 1 речі та опт від 10 шт',
        items: [
          {
            serviceId: 'chevrons',
            title: 'Нашивки та шеврони на липучці',
            meta: 'Лазерна обрізка — краї не сатаються',
          },
          {
            serviceId: 'apparel',
            title: 'Вишивка на одязі та крої',
            meta: 'Худі, футболки, сукні, спецодяг, рушники',
          },
          {
            serviceId: 'headwear',
            title: 'Об’ємна вишивка на кепках',
            meta: 'Бейсболки, панами, шапки та рюкзаки',
          },
          {
            serviceId: 'turnkey',
            title: 'Підбір одягу та пошиття з вишивкою',
            meta: 'Закупимо базу, матеріали й фурнітуру під ключ',
          },
        ],
      },
      beat3: {
        title: 'Як проходить замовлення',
        lead: 'Не потрібен готовий макет: достатньо фото, картинки або малюнка на папері.',
        cta: 'Розповісти про ідею',
        tagLabel: 'Гарантія',
        tagValue: 'Зразок до запуску партії',
        steps: [
          {
            num: '01',
            title: 'Надішліть ідею чи фото',
            desc: 'Підійде звичайне фото з телефону, картинка або малюнок на папері.',
          },
          {
            num: '02',
            title: 'Візуалізація за 15 хвилин',
            desc: 'Безкоштовно покажемо майбутню вишивку та назвемо точну вартість.',
          },
          {
            num: '03',
            title: 'Погодження першого зразка',
            desc: 'Надішлемо фото готової вишивки перед тим, як запускати тираж.',
          },
          {
            num: '04',
            title: 'Виготовлення точно в строк',
            desc: 'Дбайливо спакуємо й відправимо по Україні у погоджену дату.',
          },
        ],
      },
    },
    portfolio: {
      title: 'Приклади робіт із нашого цеху',
      subtitle: 'Реальні замовлення нашого цеху — від іменних нашивок до колекційного одягу.',
      itemCta: 'Хочу схоже',
      items: [
        {
          image: '/images/gallery/01-olympic-patches.jpg',
          alt: 'Іменні вишиті нашивки українських олімпійців на світлій тканині',
          title: 'Іменні нашивки олімпійців',
          description: 'Чітка вишивка прізвищ та окантовки насиченою синьою ниткою.',
        },
        {
          image: '/images/gallery/02-pronto-polo.jpg',
          alt: 'Вишивка логотипа PRONTO caffetteria на темних поло',
          title: 'Поло для кав’ярні PRONTO',
          description: 'Корпоративна вишивка золотистою ниткою на серії темних поло.',
        },
        {
          image: '/images/gallery/03-dress-silver.jpg',
          alt: 'Металізована срібна вишивка геометричного орнаменту на синій сукні',
          title: 'Вишивка на вечірній сукні',
          description: 'Делікатний геометричний орнамент срібною ниткою по лінії плечей.',
        },
        {
          image: '/images/gallery/04-evacuation-velcro.jpg',
          alt: 'Червоні шеврони на липучці ЕВАКУАЦІЯ та круглі нашивки ВОСТОК SOS',
          title: 'Шеврони «Евакуація» та «Восток SOS»',
          description: 'Партія нашивок на липучці з акуратною лазерною обрізкою краю.',
        },
        {
          image: '/images/gallery/05-sportlife-patches.jpg',
          alt: 'Фігурні вишиті шеврони щитоподібної форми для SPORT LIFE',
          title: 'Нашивки для мережі SPORT LIFE',
          description: 'Фігурні шеврони складної форми з високою деталізацією малюнка.',
        },
        {
          image: '/images/gallery/06-robe-bicycle.jpg',
          alt: 'Кольорова машинна вишивка велосипеда на сірому махровому халаті',
          title: 'Вишивка на махровому халаті',
          description: 'Акуратний різнокольоровий малюнок, що не просідає у ворс тканини.',
        },
      ],
    },
    proof: {
      title: 'Чому нам довіряють серйозні замовлення',
      metrics: [
        {
          value: '15 хв',
          label: 'безкоштовно покажемо візуалізацію — навіть за малюнком від руки',
        },
        {
          value: 'Вчасно',
          label: 'вкладаємося в погоджені строки з урахуванням доставки по Україні',
        },
        {
          value: 'Не сатається',
          label: 'лазерна обрізка країв і нитки, які не линяють та не вигорають',
        },
        { value: 'Під ключ', label: 'підберемо худі, кепки, футболки, рюкзаки, рушники чи халати' },
      ],
      ctaTitle: 'Підберемо потрібний одяг під вишивку чи шеврони',
      ctaSubtitle:
        'У нашому каталозі є худі, рюкзаки, кепки, футболки, поло, рушники, халати та інші вироби — або акуратно вишиємо на ваших речах.',
      ctaPrimary: 'Залишити заявку',
      ctaSecondary: 'Написати в Telegram',
    },
    reviews: {
      title: 'Що кажуть клієнти, які вже зробили замовлення',
      subtitle: 'Реальні повідомлення від замовників після отримання готових виробів.',
      googleBadge: '4,4 ★ у Google · 21 відгук',
      prevAria: 'Попередній відгук',
      nextAria: 'Наступний відгук',
      items: [
        {
          quote:
            '«Добрий вечір, нарешті дісталися до мене костюми — побачив вишивку і просто в захваті! Кольори ниток ідеально підібрані, ви зробили все чудово. Дякую вам велике!»',
          context: 'Вишивка на костюмах · Telegram',
          time: '20:11',
        },
        {
          quote:
            '«Добрий день, логотипи супер! Трохи згодом зроблю замовлення для співробітників клініки.»',
          context: 'Корпоративні логотипи · Telegram',
          time: '12:28',
        },
        {
          quote: '«Андрію, дякую. Усе забрав, вийшло дуже добре.»',
          context: 'Готове замовлення · Месенджер',
          time: '12:11',
        },
      ],
    },
    clients: {
      title: 'Компанії, з якими ми працюємо',
      subtitle: 'Вишивку, шеврони та нашивки «Імперія Вишивки» обирають провідні компанії України.',
    },
    faq: {
      title: 'Часті запитання',
      items: [
        {
          q: 'Від якої кількості діють оптові ціни?',
          a: 'Оптові ціни діють від 10 штук одного малюнка. Малі та штучні замовлення від 1 речі також оперативно виконуємо.',
        },
        {
          q: 'Що робити, якщо немає готового макета?',
          a: 'Просто надішліть фото, картинку або малюнок на папері. Ми самі підготуємо макет і безкоштовно покажемо візуалізацію за 15 хвилин у робочий час.',
        },
        {
          q: 'Вишиваєте на нашому одязі чи можете підібрати свій?',
          a: 'Обидва варіанти: дбайливо вишиємо на ваших речах або деталях крою, або підберемо худі, футболки, поло, кепки, рюкзаки, рушники й халати з нашого каталогу.',
        },
        {
          q: 'Чи можна зробити замовлення терміново?',
          a: 'Так, виконуємо термінові замовлення за індивідуальною домовленістю та завжди вкладаємося в погоджені строки доставки по Україні.',
        },
      ],
    },
    form: {
      title: 'Розрахунок вартості',
      subtitle: 'Дізнайтесь вартість вашого замовлення протягом 15 хвилин у робочий час.',
      phoneLabel: 'Номер телефону',
      phonePlaceholder: '+380 96 123 45 67',
      phoneError: 'Введіть коректний номер телефону, наприклад +380965084889.',
      commentLabel: 'Що вишиваємо? (необов’язково)',
      commentPlaceholder: 'Наприклад: 30 шевронів 8×8 см, логотип є',
      fileLabel: 'Макет або фото (необов’язково)',
      fileDropPrompt: 'Перетягніть файл сюди або натисніть, щоб обрати',
      fileDropHint: 'PNG, JPG, PDF, SVG, AI, CDR, DST · до 15 МБ',
      fileTooLarge: 'Файл завеликий — максимум 15 МБ.',
      fileRemoveAria: 'Видалити файл',
      submitBtn: 'Надіслати',
      submittingBtn: 'Надсилаємо...',
      reassuranceNote: 'Зателефонуємо або напишемо в Telegram · Візуалізація безкоштовна',
      directMessengerPrompt: 'Маєте фото чи логотип? Надішліть у Telegram',
      successTitle: 'Дякуємо, заявку прийнято!',
      successText:
        'Зв’яжемося протягом 15 хвилин у робочий час (Пн–Пт 09:30–19:00). Заявки, надіслані пізніше, опрацюємо наступного робочого дня.',
      referenceLabel: 'Номер заявки',
      resetBtn: 'Надіслати ще раз',
      errorBanner: 'Не вдалося надіслати. Зателефонуйте нам або напишіть у Telegram.',
      directTitle: 'Лишились питання або готові замовити?',
      directLead:
        'Зателефонуйте — допоможемо втілити ваші ідеї щодо машинної вишивки, нашивок та шевронів.',
      openModalBtn: 'Розрахувати вартість',
      closeAria: 'Закрити вікно',
      addressValue: 'вул. Тарасівська, 32, м. Буча, Київська область',
      openMapLink: 'Відкрити в Google Картах',
      locationsValue: 'Доставка Новою Поштою по всій Україні',
      hoursValue: 'Пн–Пт 09:30–19:00 · Онлайн-заявки щодня',
    },
    footer: {
      rights: '© 2026 Імперія Вишивки',
      city: 'Київ · Буча · Доставка по Україні',
    },
    mobileBar: {
      quoteBtn: 'Розрахувати вартість',
      callAria: 'Зателефонувати +38 (096) 508-48-89',
      tgAria: 'Написати в Telegram',
    },
  },

  ru: {
    meta: {
      title: 'Машинная вышивка на заказ в Киеве — Империя Вышивки',
      description:
        'Машинная вышивка на одежде, крое и шевроны с лазерной резкой. Бесплатная визуализация за 15 мин в рабочее время. Опт от 10 шт, доставка по Украине.',
      ogLocale: 'ru_UA',
    },
    brandName: 'Империя Вышивки',
    header: {
      cta: 'Рассчитать стоимость',
      langAria: 'Выбор языка сайта',
      themeAria: 'Тема оформления',
      themeSystem: 'Системная',
      themeLight: 'Светлая',
      themeDark: 'Темная',
      navPortfolio: 'Работы',
      navReviews: 'Отзывы',
      navFaq: 'Вопросы',
      navContacts: 'Контакты',
      menuAria: 'Меню навигации',
      skipToContent: 'Перейти к содержимому',
    },
    scene: {
      orbitHint: 'Листайте вниз',
      credit: 'Фото: Ridni Store',
      beat1: {
        title: 'Заказать вышивку онлайн',
        lead: 'Нашивки и шевроны, вышивка на одежде и пошив с вышивкой с доставкой по Украине. Бесплатно покажем визуализацию и назовем цену за 15 минут в рабочее время.',
        cta: 'Заказать визуализацию',
        trustStrip: ['Визуализация за 15 мин', 'Опт от 10 шт', 'Доставка по Украине'],
        tagLabel: 'Визуализация',
        tagValue: 'Бесплатно за 15 мин',
      },
      beat2: {
        title: 'Что мы вышиваем',
        lead: 'Вышиваем на ваших вещах или подбираем одежду из нашего каталога — худи, футболки, поло, кепки, рюкзаки, полотенца и халаты.',
        tagLabel: 'Тиражи',
        tagValue: 'От 1 вещи и опт от 10 шт',
        items: [
          {
            serviceId: 'chevrons',
            title: 'Нашивки и шевроны на липучке',
            meta: 'Лазерная обрезка — края не распускаются',
          },
          {
            serviceId: 'apparel',
            title: 'Вышивка на одежде и крое',
            meta: 'Худи, футболки, платья, спецодежда, полотенца',
          },
          {
            serviceId: 'headwear',
            title: 'Объемная вышивка на кепках',
            meta: 'Бейсболки, панамы, шапки и рюкзаки',
          },
          {
            serviceId: 'turnkey',
            title: 'Подбор одежды и пошив с вышивкой',
            meta: 'Закупим базу, материалы и фурнитуру под ключ',
          },
        ],
      },
      beat3: {
        title: 'Как проходит заказ',
        lead: 'Готовый макет не нужен: достаточно фото, картинки или рисунка на бумаге.',
        cta: 'Рассказать об идее',
        tagLabel: 'Гарантия',
        tagValue: 'Образец до запуска тиража',
        steps: [
          {
            num: '01',
            title: 'Пришлите идею или фото',
            desc: 'Подойдет обычное фото с телефона, картинка или рисунок на бумаге.',
          },
          {
            num: '02',
            title: 'Визуализация за 15 минут',
            desc: 'Бесплатно покажем будущую вышивку и назовем точную стоимость.',
          },
          {
            num: '03',
            title: 'Согласование первого образца',
            desc: 'Пришлем фото готовой вышивки перед тем, как запускать партию.',
          },
          {
            num: '04',
            title: 'Изготовление точно в срок',
            desc: 'Бережно упакуем и отправим по Украине в согласованную дату.',
          },
        ],
      },
    },
    portfolio: {
      title: 'Примеры работ из нашего цеха',
      subtitle: 'Реальные заказы нашего цеха — от именных нашивок до коллекционной одежды.',
      itemCta: 'Хочу похожее',
      items: [
        {
          image: '/images/gallery/01-olympic-patches.jpg',
          alt: 'Именные вышитые нашивки украинских олимпийцев на светлой ткани',
          title: 'Именные нашивки олимпийцев',
          description: 'Четкая вышивка фамилий и окантовки насыщенной синей нитью.',
        },
        {
          image: '/images/gallery/02-pronto-polo.jpg',
          alt: 'Вышивка логотипа PRONTO caffetteria на темных поло',
          title: 'Поло для кофейни PRONTO',
          description: 'Корпоративная вышивка золотистой нитью на серии темных поло.',
        },
        {
          image: '/images/gallery/03-dress-silver.jpg',
          alt: 'Металлизированная серебряная вышивка геометрического орнамента на синем платье',
          title: 'Вышивка на вечернем платье',
          description: 'Деликатный геометрический орнамент серебряной нитью по линии плеч.',
        },
        {
          image: '/images/gallery/04-evacuation-velcro.jpg',
          alt: 'Красные шевроны на липучке ЕВАКУАЦІЯ и круглые нашивки ВОСТОК SOS',
          title: 'Шевроны «Евакуація» и «Восток SOS»',
          description: 'Партия нашивок на липучке с аккуратной лазерной обрезкой края.',
        },
        {
          image: '/images/gallery/05-sportlife-patches.jpg',
          alt: 'Фигурные вышитые шевроны щитовидной формы для SPORT LIFE',
          title: 'Нашивки для сети SPORT LIFE',
          description: 'Фигурные шевроны сложной формы с высокой детализацией рисунка.',
        },
        {
          image: '/images/gallery/06-robe-bicycle.jpg',
          alt: 'Цветная машинная вышивка велосипеда на сером махровом халате',
          title: 'Вышивка на махровом халате',
          description: 'Аккуратный разноцветный рисунок, который не проваливается в ворс.',
        },
      ],
    },
    proof: {
      title: 'Почему нам доверяют серьезные заказы',
      metrics: [
        { value: '15 мин', label: 'бесплатно покажем визуализацию — даже по рисунку от руки' },
        {
          value: 'В срок',
          label: 'укладываемся в согласованные сроки с учетом доставки по Украине',
        },
        {
          value: 'Без бахромы',
          label: 'лазерная обрезка краев и нитки, которые не линяют и не выгорают',
        },
        { value: 'Под ключ', label: 'подберем худи, кепки, футболки, рюкзаки, полотенца и халаты' },
      ],
      ctaTitle: 'Подберем нужную одежду под вышивку или шевроны',
      ctaSubtitle:
        'В нашем каталоге есть худи, рюкзаки, кепки, футболки, поло, полотенца, халаты и другие изделия — или аккуратно вышьем на ваших вещах.',
      ctaPrimary: 'Оставить заявку',
      ctaSecondary: 'Написать в Telegram',
    },
    reviews: {
      title: 'Что говорят клиенты, которые уже сделали заказ',
      subtitle: 'Реальные сообщения от заказчиков после получения готовых изделий.',
      googleBadge: '4,4 ★ в Google · 21 отзыв',
      prevAria: 'Предыдущий отзыв',
      nextAria: 'Следующий отзыв',
      items: [
        {
          quote:
            '«Добрый вечер, добрались до меня костюмы наконец-то, увидел вышивку и просто в восторге, цвета ниток идеально подобраны, вы сделали все прекрасно! Спасибо вам большое!»',
          context: 'Вышивка на костюмах · Telegram',
          time: '20:11',
        },
        {
          quote: '«Добрый день, логотипы супер! Чуть позже сделаю заказ для сотрудников клиники.»',
          context: 'Корпоративные логотипы · Telegram',
          time: '12:28',
        },
        {
          quote: '«Андрей, спасибо. Все забрал, получилось очень хорошо.»',
          context: 'Готовый заказ · Мессенджер',
          time: '12:11',
        },
      ],
    },
    clients: {
      title: 'Компании, с которыми мы работаем',
      subtitle: 'Вышивку, шевроны и нашивки «Империя Вышивки» выбирают ведущие компании Украины.',
    },
    faq: {
      title: 'Частые вопросы',
      items: [
        {
          q: 'От какого количества действуют оптовые цены?',
          a: 'Оптовые цены действуют от 10 штук одного рисунка. Небольшие и штучные заказы от 1 вещи тоже оперативно выполняем.',
        },
        {
          q: 'Что делать, если нет готового макета?',
          a: 'Просто пришлите фото, картинку или рисунок на бумаге. Мы сами подготовим макет и бесплатно покажем визуализацию за 15 минут в рабочее время.',
        },
        {
          q: 'Вышиваете на нашей одежде или можете подобрать свою?',
          a: 'Оба варианта: бережно вышьем на ваших вещах или деталях кроя, либо подберем худи, футболки, поло, кепки, рюкзаки, полотенца и халаты из нашего каталога.',
        },
        {
          q: 'Можно ли выполнить заказ срочно?',
          a: 'Да, выполняем срочные заказы по индивидуальной договоренности и всегда укладываемся в согласованные сроки доставки по Украине.',
        },
      ],
    },
    form: {
      title: 'Расчет стоимости',
      subtitle: 'Узнайте стоимость вашего заказа в течение 15 минут в рабочее время.',
      phoneLabel: 'Номер телефона',
      phonePlaceholder: '+380 96 123 45 67',
      phoneError: 'Введите корректный номер телефона, например +380965084889.',
      commentLabel: 'Что вышиваем? (необязательно)',
      commentPlaceholder: 'Например: 30 шевронов 8×8 см, логотип есть',
      fileLabel: 'Макет или фото (необязательно)',
      fileDropPrompt: 'Перетащите файл сюда или нажмите, чтобы выбрать',
      fileDropHint: 'PNG, JPG, PDF, SVG, AI, CDR, DST · до 15 МБ',
      fileTooLarge: 'Файл слишком большой — максимум 15 МБ.',
      fileRemoveAria: 'Удалить файл',
      submitBtn: 'Отправить',
      submittingBtn: 'Отправляем...',
      reassuranceNote: 'Перезвоним или напишем в Telegram · Визуализация бесплатная',
      directMessengerPrompt: 'Есть фото или логотип? Отправьте в Telegram',
      successTitle: 'Спасибо, заявка принята!',
      successText:
        'Свяжемся в течение 15 минут в рабочее время (Пн–Пт 09:30–19:00). Заявки, отправленные позже, обработаем на следующий рабочий день.',
      referenceLabel: 'Номер заявки',
      resetBtn: 'Отправить еще раз',
      errorBanner: 'Не удалось отправить. Позвоните нам или напишите в Telegram.',
      directTitle: 'Остались вопросы или готовы заказать?',
      directLead:
        'Позвоните — поможем воплотить ваши идеи по машинной вышивке, нашивкам и шевронам.',
      openModalBtn: 'Рассчитать стоимость',
      closeAria: 'Закрыть окно',
      addressValue: 'ул. Тарасовская, 32, г. Буча, Киевская область',
      openMapLink: 'Открыть в Google Картах',
      locationsValue: 'Доставка Новой Почтой по всей Украине',
      hoursValue: 'Пн–Пт 09:30–19:00 · Онлайн-заявки ежедневно',
    },
    footer: {
      rights: '© 2026 Империя Вышивки',
      city: 'Киев · Буча · Доставка по Украине',
    },
    mobileBar: {
      quoteBtn: 'Рассчитать стоимость',
      callAria: 'Позвонить +38 (096) 508-48-89',
      tgAria: 'Написать в Telegram',
    },
  },

  en: {
    meta: {
      title: 'Custom Machine Embroidery in Kyiv — Embroidery Empire',
      description:
        'Custom machine embroidery on apparel and laser-cut Velcro patches in Ukraine. Free 15-min preview during business hours. Wholesale from 10 pcs.',
      ogLocale: 'en_US',
    },
    brandName: 'Embroidery Empire',
    header: {
      cta: 'Get a quote',
      langAria: 'Select site language',
      themeAria: 'Color theme',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'Dark',
      navPortfolio: 'Work',
      navReviews: 'Reviews',
      navFaq: 'FAQ',
      navContacts: 'Contacts',
      menuAria: 'Navigation menu',
      skipToContent: 'Skip to content',
    },
    scene: {
      orbitHint: 'Scroll down',
      credit: 'Photo: Ridni Store',
      beat1: {
        title: 'Order custom embroidery online',
        lead: 'Patches and chevrons, clothing embroidery, and custom-sewn garments delivered across Ukraine. Free preview and exact quote within 15 minutes during business hours.',
        cta: 'Get free preview',
        trustStrip: ['15-min preview', 'Wholesale from 10 pcs', 'Delivery across Ukraine'],
        tagLabel: 'Preview',
        tagValue: 'Free in 15 min',
      },
      beat2: {
        title: 'What we embroider',
        lead: 'We embroider on your garments or source blanks from our catalog — hoodies, tees, polos, caps, backpacks, towels, and robes.',
        tagLabel: 'Order size',
        tagValue: 'From 1 piece · wholesale 10+',
        items: [
          {
            serviceId: 'chevrons',
            title: 'Velcro patches and chevrons',
            meta: 'Laser-cut edges that never fray',
          },
          {
            serviceId: 'apparel',
            title: 'Embroidery on clothes & panels',
            meta: 'Hoodies, tees, dresses, workwear, towels',
          },
          {
            serviceId: 'headwear',
            title: 'Raised embroidery on caps',
            meta: 'Baseball caps, beanies, hats & backpacks',
          },
          {
            serviceId: 'turnkey',
            title: 'Garment sourcing & sewing',
            meta: 'We source blanks, fabric and hardware end to end',
          },
        ],
      },
      beat3: {
        title: 'How ordering works',
        lead: 'No design file needed — a phone photo, picture, or paper sketch is enough.',
        cta: 'Share your idea',
        tagLabel: 'Guarantee',
        tagValue: 'Sample approved first',
        steps: [
          {
            num: '01',
            title: 'Send a photo or sketch',
            desc: 'A phone snapshot, image, or drawing on paper works great.',
          },
          {
            num: '02',
            title: 'Free preview in 15 minutes',
            desc: 'See how your embroidery will look and get the exact price.',
          },
          {
            num: '03',
            title: 'Approve the first sample',
            desc: 'We send a photo of the first stitched piece before running the batch.',
          },
          {
            num: '04',
            title: 'Delivered right on schedule',
            desc: 'Carefully packed and shipped anywhere in Ukraine on your agreed date.',
          },
        ],
      },
    },
    portfolio: {
      title: 'Examples of our workshop work',
      subtitle: 'Real orders from our workshop — from custom name patches to designer garments.',
      itemCta: 'Request similar',
      items: [
        {
          image: '/images/gallery/01-olympic-patches.jpg',
          alt: 'Embroidered name patches for Ukrainian Olympic athletes on cream woven fabric',
          title: 'Olympic athlete name patches',
          description: 'Crisp lettering and bordered frames stitched in rich royal-blue thread.',
        },
        {
          image: '/images/gallery/02-pronto-polo.jpg',
          alt: 'PRONTO caffetteria golden embroidered logo on dark charcoal polo shirts',
          title: 'PRONTO caffetteria uniforms',
          description: 'Golden-yellow brand embroidery across a batch of charcoal polo shirts.',
        },
        {
          image: '/images/gallery/03-dress-silver.jpg',
          alt: 'Silver metallic geometric embroidery along the shoulders of a slate-blue dress',
          title: 'Evening dress embroidery',
          description:
            'Fine geometric motif stitched in metallic silver thread along the neckline.',
        },
        {
          image: '/images/gallery/04-evacuation-velcro.jpg',
          alt: 'Red Velcro patches reading ЕВАКУАЦІЯ and round ВОСТОК SOS patches',
          title: 'Evacuation & Vostok SOS patches',
          description: 'Batch of Velcro patches finished with clean laser-cut edges.',
        },
        {
          image: '/images/gallery/05-sportlife-patches.jpg',
          alt: 'Shield-shaped embroidered patches for SPORT LIFE fitness club',
          title: 'SPORT LIFE shield patches',
          description: 'Custom-shaped embroidered crests with sharp graphic detailing.',
        },
        {
          image: '/images/gallery/06-robe-bicycle.jpg',
          alt: 'Multicolor embroidered road bicycle on a grey terrycloth bathrobe',
          title: 'Terrycloth bathrobe embroidery',
          description: 'Clean multicolor artwork stitched neatly on plush looped fabric.',
        },
      ],
    },
    proof: {
      title: 'Why clients trust us with serious orders',
      metrics: [
        { value: '15 min', label: 'free preview of your design — even from a hand drawing' },
        { value: 'On time', label: 'we meet agreed deadlines including delivery across Ukraine' },
        { value: 'Built to last', label: 'laser-cut edges and threads that never bleed or fade' },
        {
          value: 'Full catalog',
          label: 'we source hoodies, caps, tees, backpacks, towels & robes',
        },
      ],
      ctaTitle: 'We can source the right garments for your embroidery',
      ctaSubtitle:
        'Our catalog includes hoodies, backpacks, caps, t-shirts, polos, towels, robes, and more — or we carefully embroider your own items.',
      ctaPrimary: 'Leave a request',
      ctaSecondary: 'Message on Telegram',
    },
    reviews: {
      title: 'What clients say after receiving their orders',
      subtitle: 'Real messages sent by customers right after unboxing their embroidered items.',
      googleBadge: '4.4 ★ on Google · 21 reviews',
      prevAria: 'Previous review',
      nextAria: 'Next review',
      items: [
        {
          quote:
            '“Good evening, the suits finally arrived — saw the embroidery and I am thrilled! Thread colors match perfectly, you did an amazing job. Thank you so much!”',
          context: 'Suit embroidery · Telegram',
          time: '20:11',
        },
        {
          quote:
            '“Good afternoon, the logos look great! I will place another order for our clinic staff soon.”',
          context: 'Corporate logos · Telegram',
          time: '12:28',
        },
        {
          quote: '“Andrii, thank you. Picked everything up, it turned out really well.”',
          context: 'Custom batch · Messenger',
          time: '12:11',
        },
      ],
    },
    clients: {
      title: 'Companies we work with',
      subtitle: 'Embroidery, patches and chevrons trusted by leading companies across Ukraine.',
    },
    faq: {
      title: 'Common questions',
      items: [
        {
          q: 'When do wholesale prices start?',
          a: 'Wholesale pricing starts at 10 pieces of the same design. We also quickly fulfill small and single-piece orders.',
        },
        {
          q: 'What if I do not have a ready design file?',
          a: 'Just send a photo, image, or sketch on paper. We prepare the artwork and send a free preview in 15 minutes during business hours.',
        },
        {
          q: 'Do you embroider our clothes or supply blanks?',
          a: 'Both: we handle your garments or cut panels with care, or supply hoodies, tees, polos, caps, backpacks, towels, and robes from our catalog.',
        },
        {
          q: 'Can you handle an urgent order?',
          a: 'Yes, we take rush orders by individual agreement and always deliver on the promised date across Ukraine.',
        },
      ],
    },
    form: {
      title: 'Get a cost estimate',
      subtitle: 'Find out the price of your order within 15 minutes during business hours.',
      phoneLabel: 'Phone number',
      phonePlaceholder: '+380 96 123 45 67',
      phoneError: 'Enter a valid phone number, e.g. +380965084889.',
      commentLabel: 'What are we embroidering? (optional)',
      commentPlaceholder: 'E.g. 30 Velcro patches 8×8 cm, logo ready',
      fileLabel: 'Artwork or photo (optional)',
      fileDropPrompt: 'Drop a file here or click to browse',
      fileDropHint: 'PNG, JPG, PDF, SVG, AI, CDR, DST · up to 15 MB',
      fileTooLarge: 'File is too large — maximum 15 MB.',
      fileRemoveAria: 'Remove file',
      submitBtn: 'Send',
      submittingBtn: 'Sending...',
      reassuranceNote: 'We call or message on Telegram · Free preview',
      directMessengerPrompt: 'Have a photo or logo? Send it on Telegram',
      successTitle: 'Thank you, request received!',
      successText:
        'We will contact you within 15 minutes during business hours (Mon–Fri 09:30–19:00). Requests sent later are processed the next business day.',
      referenceLabel: 'Request #',
      resetBtn: 'Send another',
      errorBanner: 'Could not send. Please call us or message on Telegram.',
      directTitle: 'Have questions or ready to order?',
      directLead:
        'Give us a call — we will help bring your embroidery, patch, or chevron ideas to life.',
      openModalBtn: 'Get a quote',
      closeAria: 'Close dialog',
      addressValue: '32 Tarasivska St, Bucha, Kyiv Oblast, Ukraine',
      openMapLink: 'Open in Google Maps',
      locationsValue: 'Nova Poshta delivery across Ukraine',
      hoursValue: 'Mon–Fri 09:30–19:00 · Online requests daily',
    },
    footer: {
      rights: '© 2026 Embroidery Empire',
      city: 'Kyiv · Bucha · Delivery across Ukraine',
    },
    mobileBar: {
      quoteBtn: 'Get a quote',
      callAria: 'Call +38 (096) 508-48-89',
      tgAria: 'Message on Telegram',
    },
  },
};
