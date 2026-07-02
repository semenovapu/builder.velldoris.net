import { useEffect, useRef, useState } from "react";
import styles from "./Objects.module.scss";

type cityType = {
  id?: number,
  title: string,
  years: yearType[],
}

type yearType = {
  id?: number,
  title: string,
  objects: objectType[],
}

type objectType = {
  id?: number,
  title: string,
  imgSrc: string,
  doors: doorType[],
  content: string,
}

type doorType = {
  id?: number,
  imgSrc: string,
}

function Objects() {
  const [isInited, setIsInited] = useState<boolean>(false)
  const [activeCityId, setActiveCityId] = useState<number>(0)
  const [activeYearId, setActiveYearId] = useState<number>(0)
  const [activeObjectId, setActiveObjectId] = useState<number>(0)
  const cities = useRef<cityType[]>([
    {
      title: 'Санкт-Петербург',
      years: [
        {
          title: '2025 г',
          objects: [
            {
              title: 'Общеобразовательная школа и детский сад на 190 мест',
              imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербург Красное село Общеобразовательная школа и детский сад на 190 мест.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербург Красное село Общеобразовательная школа и детский сад на 190 мест_01.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербург Красное село Общеобразовательная школа и детский сад на 190 мест_02.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербург Красное село Общеобразовательная школа и детский сад на 190 мест_03.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные EIS 30 в CPL белый и сотовые облегченный Смарт в CPL арабика песочный класса прочности МД3',
            },
            {
              title: 'Санкт-Петербургская государственная консерватория им. Н.А. Римского-Корсакова.',
              imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербургская государственная консерватория.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербургская государственная консерватория_01.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербургская государственная консерватория_02.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербургская государственная консерватория_03.jpg', import.meta.url).href,
                },
              ],
              content: 'Поставка дверей Сканди 3P, Сканди 3V. Эмаль белая, система контроля доступа',
            },
            {
              title: 'Школа № 165, отделение дошкольного и начального образования',
              imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербург Школа № 165, отделение дошкольного и начального образования.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербург Школа № 165, отделение дошкольного и начального образования_01.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербург Школа № 165, отделение дошкольного и начального образования_02.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2025/Санкт-Петербург Школа № 165, отделение дошкольного и начального образования_03.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные EIS 30 в CPL белый и сотовые облегченный Смарт в CPL арабика песочный класса прочности МД3',
            },
          ],
        },
        {
          title: '2024 г',
          objects: [
            {
              title: 'ДОО ЖК "Северная долина"',
              imgSrc: new URL('/src/assets/objects/2024/Санкт-Петербург ДОО ЖК Северная долина.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2024/Санкт-Петербург ДОО ЖК Северная долина_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери сотовые и фрамуги в покрытии экошпон, цвет Дуб белый',
            },
          ],
        },
        {
          title: '2021 г',
          objects: [
            {
              title: 'Апарт-Отель "ZOOM"',
              imgSrc: new URL('/src/assets/objects/2021/Санкт-Петербург Апарт-Отель ZOOM.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2021/Санкт-Петербург Апарт-Отель ZOOM_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Усиленные, CPL Дуб сонома светлый',
            },
          ],
        },
        {
          title: '2018 г',
          objects: [
            {
              title: 'Гранд отель "Чайковский"',
              imgSrc: new URL('/src/assets/objects/2018/Санкт-Петербург Гранд отель Чайковский.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2018/Санкт-Петербург Гранд отель Чайковский_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные и сотовые в CPL цвет Орех Лирико',
            },
          ],
        },
      ],
    },
    {
      title: 'Екатеринбург',
      years: [
        {
          title: '2024 г',
          objects: [
            {
              title: 'Академический районный суд',
              imgSrc: new URL('/src/assets/objects/2024/Екатеринбург Академический районный суд.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2024/Екатеринбург Академический районный суд_01.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2024/Екатеринбург Академический районный суд_02.jpg', import.meta.url).href,
                },
              ],
              content: 'Усиленные и сотовые двери Смарт в покрытии экошпон венге браун. Дополнительно: фальшфрамугиг',
            },
          ],
        },
      ],
    },
    {
      title: 'Сочи',
      years: [
        {
          title: '2025 г',
          objects: [
            {
              title: 'Отель "Бора-Бора"',
              imgSrc: new URL('/src/assets/objects/2025/Сочи Отель Бора-Бора.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2025/Сочи Отель Бора-Бора_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные и сотовые в покрытии SoftTouch, цвет  Ясень грей Структурный',
            },
          ],
        },
        {
          title: '2020 г',
          objects: [
            {
              title: 'Пансионат "Бургас"',
              imgSrc: new URL('/src/assets/objects/2020/Сочи Пансионат Бургас.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2020/Сочи Пансионат Бургас_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери в экошпоне дуб европейский',
            },
            {
              title: 'Апарт-отель "Лазурный берег"',
              imgSrc: new URL('/src/assets/objects/2020/Сочи п Эсто Апарт-отель Лазурный берег.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2020/Сочи п Эсто Апарт-отель Лазурный берег_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные CPL цвет Марино',
            },
          ],
        },
        {
          title: '2019 г',
          objects: [
            {
              title: 'СПА-Отель "Охотник"',
              imgSrc: new URL('/src/assets/objects/2019/Сочи СПА-Отель Охотник.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2019/Сочи СПА-Отель Охотник_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные  CPL цвет Афромозия графит',
            },
          ],
        },
      ],
    },
    {
      title: 'Свердловск',
      years: [
        {
          title: '2024 г',
          objects: [
            {
              title: 'ДОО ЖК "Северная долина"',
              imgSrc: new URL('/src/assets/objects/2024/Пышма Свердловская область ДОО ЖК Северная долина.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2024/Пышма Свердловская область ДОО ЖК Северная долина _01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери сотовые и фрамуги в покрытии экошпон, цвет Дуб белый',
            },
          ],
        },
        {
          title: '2018 г',
          objects: [
            {
              title: 'ГОК гостиница "Лесная жемчужина"',
              imgSrc: new URL('/src/assets/objects/2018/Свердловская обл гРевда ГОК гостиница Лесная жемчужина.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2018/Свердловская обл гРевда ГОК гостиница Лесная жемчужина_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Белые двери в CPL сотовые, усиленные, огнестойкие EI30/38dB',
            },
          ],
        },
      ],
    },
    {
      title: 'Ставрополь',
      years: [
        {
          title: '2022 г',
          objects: [
            {
              title: 'Краевая детская клиническая больница',
              imgSrc: new URL('/src/assets/objects/2022/Ставрополь Краевая детская клиническая больница.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2022/Ставрополь Краевая детская клиническая больница_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери межкомнатные в CPL цвет Белый',
            },
          ],
        },
      ],
    },
    {
      title: 'Анапа',
      years: [
        {
          title: '2020 г',
          objects: [
            {
              title: 'Отель "Majestic"',
              imgSrc: new URL('/src/assets/objects/2020/Анапа Отель Majestic.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2020/Анапа Отель Majestic_01.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2020/Анапа Отель Majestic_02.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2020/Анапа Отель Majestic_03.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные и сотовые в покрытии CPL',
            },
          ],
        },
      ],
    },
    {
      title: 'Южно-Сахалинск',
      years: [
        {
          title: '2025 г',
          objects: [
            {
              title: 'Студенческий городок вместимостью 1500 мест в составе кампуса "СахалинТех"',
              imgSrc: new URL('/src/assets/objects/2025/Южно-Сахалинск Студенческий городок вместимостью 1500 мест в составе кампуса СахалинТех.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2025/Южно-Сахалинск Студенческий городок вместимостью 1500 мест в составе кампуса СахалинТех_01.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2025/Южно-Сахалинск Студенческий городок вместимостью 1500 мест в составе кампуса СахалинТех_02.jpg', import.meta.url).href,
                },
                {
                  imgSrc: new URL('/src/assets/objects/2025/Южно-Сахалинск Студенческий городок вместимостью 1500 мест в составе кампуса СахалинТех_03.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные EIS 30 в CPL белый и сотовые Смарт в CPL дуб белый класса прочности МД3',
            },
          ],
        },
      ],
    },
    {
      title: 'Краснодар',
      years: [
        {
          title: '2023 г',
          objects: [
            {
              title: 'Отель "Аркадия by Provence" 4*',
              imgSrc: new URL('/src/assets/objects/2023/Краснодарский край п ЭстоОтель Аркадия by Provence4.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2023/Краснодарский край п ЭстоОтель Аркадия by Provence4_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные и сотовые в покрытии Egger Дуб Чарльстон тёмно-коричневый',
            },
          ],
        },
        {
          title: '2020 г',
          objects: [
            {
              title: 'Отель "Gold inn Garden"',
              imgSrc: new URL('/src/assets/objects/2020/Краснодар Отель Gold inn Garden.jpg', import.meta.url).href,
              doors: [
                {
                  imgSrc: new URL('/src/assets/objects/2020/Краснодар Отель Gold inn Garden_01.jpg', import.meta.url).href,
                },
              ],
              content: 'Двери противопожарные и сотовые CPL цвет Льняной',
            },
          ],
        },
      ],
    },
  ])

  useEffect(() => {
    cities.current = cities.current.map((city, index) => {
      city.id = index

      city.years = city.years.map((year, index) => {
        year.id = index

        year.objects = year.objects.map((object, index) => {
          object.id = index

          object.doors.map((door, index) => {
            door.id = index

            return door
          })

          return object
        })

        return year
      })

      return city
    })

    setIsInited(true)
  })

  if (!isInited)
    return <></>

  const ativeObjectsCount = cities.current.find(city => city.id === activeCityId)?.years.find(year => year.id === activeYearId)?.objects?.length

  return (
    <section id="objects" className={styles.objects}>

      <h2 className={styles.objects__title}>
        Мы работаем со строительными объектами<br />по всей России
      </h2>
      <div className={styles.objects__subTitle}>
        Жилые дома, объекты социальной инфроструктуры, гостиницы<br />и многое другое
      </div>

      <div className={styles.objects__citiesList}>
        {cities.current.map(city => {
          return (
            <div
              key={city.id}
              className={`${styles.objects__citiesList__item}${city.id === activeCityId ? ` ${styles.active}` : ''}`}
              onClick={() => city.id !== activeCityId && (setActiveCityId(city?.id || 0), setActiveYearId(0), setActiveObjectId(0))}
            >
              {city.title}
            </div>
          )
        })}
      </div>

      <div className={styles.objects__yearsList}>
        {cities.current.find(city => city.id === activeCityId)?.years.map(year => {
          return (
            <div
              key={year.id}
              className={`${styles.objects__yearsList__item}${year.id === activeYearId ? ` ${styles.active}` : ''}`}
              onClick={() => year.id !== activeYearId && (setActiveYearId(year?.id || 0), setActiveObjectId(0))}
            >
              {year.title}
            </div>
          )
        }) || ''}
      </div>

      <div className={styles.objects__objectsList}>
        {ativeObjectsCount ? (
          <>
            {cities.current.find(city => city.id === activeCityId)?.years.find(year => year.id === activeYearId)?.objects.map(object => {
              return (
                <div key={object.id} className={`${styles.objects__objectsList__item}${object.id === activeObjectId ? ` ${styles.active}` : ''}`}>
                  <div className={styles.objects__objectsList__item__title}>
                    {object.title}
                  </div>
                  <div className={styles.objects__objectsList__item__img} style={{ backgroundImage: `url("${object.imgSrc}")`, }}>

                  </div>
                  <div className={styles.objects__objectsList__item__body}>
                    <div className={styles.objects__objectsList__item__body__title}>
                      {object.title}
                    </div>
                    <div className={styles.objects__objectsList__item__body__detailText}>
                      детали проекта:
                    </div>
                    <div className={styles.objects__objectsList__item__body__doors}>
                      {object.doors.map(door => {
                        return (
                          <img key={door.id} src={door.imgSrc} alt={object.title} />
                        )
                      })}
                      <div className={styles.objects__objectsList__item__body__doors__content}>
                        {object.content}
                      </div>
                    </div>
                  </div>
                </div>
              )
            }) || ''}
            {activeObjectId ? (
              <div
                className={`${styles.objects__objectsList__arrow} ${styles.objects__objectsList__arrow__left}`}
                onClick={() => setActiveObjectId(activeObjectId - 1)}
              >
                &#8249;
              </div>
            ) : ''}
            {activeObjectId !== ativeObjectsCount - 1 ? (
              <div
                className={`${styles.objects__objectsList__arrow} ${styles.objects__objectsList__arrow__right}`}
                onClick={() => setActiveObjectId(activeObjectId + 1)}
              >
                &#8250;
              </div>
            ) : ''}
          </>
        ) : ''}
      </div>

    </section >
  );
}

export default Objects;