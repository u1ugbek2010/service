window.OS=window.OS||{};
(function(){
// ===== ADMIN LOGIN: login/parolni SHU YERDAN o'zgartiring =====
// Diqqat: bu frontend-demo himoya. Kod brauzerda ochiq, internetdagi production uchun yagona himoya bo'la olmaydi.
OS.CFG={NS:'orinboy_servise_v1',USER:'admin',PASS:'admin1234',TIMEOUT:1800000};
// Rasm URLlari (Unsplash). Ishlatishdan oldin ochib tekshiring. Xatoda "Rasm vaqtincha mavjud emas" bloki chiqadi.
OS.IMG={
 hero:'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1600&q=80&auto=format', // mexanik avtomobil ustida ishlamoqda
 st:[
  'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?w=1200&q=80&auto=format', // ustaxona / diagnostika
  'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80&auto=format', // motor servis
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&q=80&auto=format', // avtomobil / xodovoy
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80&auto=format'  // avtoelektrik / premium avto
 ]};
OS.SERVICES=[
 {id:'diag',p:150000,uz:["Kompyuter diagnostikasi","Xatolarni aniqlash va avtomobil holatini tahlil qilish."],ru:["Компьютерная диагностика","Выявление ошибок и анализ состояния автомобиля."]},
 {id:'motor',p:500000,uz:["Motor ta'miri","Dvigatel diagnostikasi va ta'miri."],ru:["Ремонт двигателя","Диагностика и ремонт двигателя."]},
 {id:'xod',p:200000,uz:["Xodovoy ta'miri","Osma, yurish qismi, rul tizimi va shassi."],ru:["Ремонт ходовой","Подвеска, ходовая часть, рулевая система и шасси."]},
 {id:'elek',p:150000,uz:["Avtoelektrik","Elektr diagnostikasi, simlar va datchiklar."],ru:["Автоэлектрика","Диагностика электрики, проводка и датчики."]},
 {id:'moy',p:80000,uz:["Moy almashtirish","Dvigatel moyi va moy filtrini almashtirish."],ru:["Замена масла","Замена моторного масла и масляного фильтра."]},
 {id:'filtr',p:60000,uz:["Filtr almashtirish","Havo, salon va yoqilg'i filtrlari."],ru:["Замена фильтров","Воздушный, салонный и топливный фильтры."]},
 {id:'kompl',p:250000,uz:["Kompleks texnik ko'rik","Avtomobilning to'liq texnik tekshiruvi."],ru:["Комплексный осмотр","Полная техническая проверка автомобиля."]}];
OS.CLS={A:1,B:1.15,C:1.3};
OS.CPLX=[1,1.2,1.5];
OS.CARS={Chevrolet:{Nexia:'A',Cobalt:'A',Gentra:'A',Lacetti:'A',Spark:'A',Damas:'A',Malibu:'B',Tracker:'B',Onix:'A'},Kia:{Rio:'B',Sportage:'C'},Hyundai:{Accent:'B',Elantra:'B',Tucson:'C'},Toyota:{Corolla:'B',Camry:'C'},Daewoo:{Matiz:'A',Nexia:'A'}};
OS.T={
uz:{n_home:"Bosh sahifa",n_services:"Xizmatlar",n_process:"Jarayon",n_queue:"Navbat",n_reviews:"Sharhlar",n_partners:"Hamkorlar",n_contacts:"Kontaktlar",cta_book:"Online yozilish",
hero_h:"Avtomobilingizga professional yondashuv.",hero_p:"Diagnostika, ta'mirlash va texnik xizmat — ishonchli ustalar va zamonaviy yondashuv bilan.",cta_q:"Online navbatga yozilish",cta_view:"Xizmatlarni ko'rish",
st_open:"Servis ochiq",st_lunch:"Tushlik tanaffusi",st_closed:"Servis yopiq",hrs:"Ish vaqti",lunch:"tushlik",warn:"Servis hozir ishlamayapti. Yozilish uchun keyingi bo'sh vaqtni tanlang.",
svc_h:"Xizmatlar",from:"dan",price_note:"Narx avtomobil modeli va muammo darajasiga qarab belgilanadi.",more:"Batafsil",close:"Yopish",
proc_h:"Ustaxonada ish jarayoni",replay:"Jarayonni qayta ko'rish",
p1n:"Diagnostika",p1d:"Kompyuter diagnostikasi, xatolarni aniqlash, texnik ko'rik, holat tahlili.",p2n:"Motor servis",p2d:"Dvigatel diagnostikasi, ta'mir, texnik xizmat, moy va filtr.",p3n:"Xodovoy",p3d:"Osma tekshiruvi, yurish qismi ta'miri, rul tizimi, shassi.",p4n:"Avtoelektrik",p4d:"Elektr diagnostikasi, simlar, elektron tizimlar, datchik nosozliklari.",
calc_h:"Narx kalkulyatori",brand:"Marka",model:"Model",year:"Yil",service:"Xizmat",extras:"Qo'shimcha xizmatlar",cplx:"Murakkablik",c1:"Oddiy",c2:"O'rtacha",c3:"Murakkab",total:"Taxminiy narx",calc_note:"Yakuniy narx avtomobil diagnostikasi va usta ko'rigidan so'ng belgilanadi.",to_book:"Booking'ga o'tish",
book_h:"Online yozilish",f_name:"Ism",f_phone:"Telefon",f_plate:"Davlat raqami (ixtiyoriy)",f_problem:"Muammo tavsifi",f_date:"Sana",f_time:"Vaqt",f_note:"Izoh",send:"Yozilish",select:"Tanlang",
e_name:"Ismni kiriting (kamida 2 belgi)",e_phone:"Telefon: +998 XX XXX XX XX",e_req:"Majburiy maydon",e_year:"Yil 1980–2027 oralig'ida bo'lsin",
ok_h:"Buyurtma qabul qilindi",ok_p:"Buyurtma shu qurilmada saqlandi. Serverga yuborilmadi.",busy:"Bu vaqt band bo'lib qoldi, boshqa vaqtni tanlang.",no_slot:"Bo'sh vaqt yo'q",
queue_h:"Navbatdagi mashinalar",q_live:"Jonli",q_empty:"Hozircha navbat bo'sh.",qs_new:"Navbatda",qs_confirmed:"Tasdiqlangan",qs_service:"Servisda",qs_done:"Yakunlangan",
rev_h:"Mijozlar sharhlari",rev_name:"Ismingiz",rev_text:"Sharhingiz",rev_send:"Sharh yuborish",rev_ok:"Sharh moderatsiyaga yuborildi.",rev_empty:"Hozircha tasdiqlangan sharhlar yo'q.",avg:"O'rtacha",cnt:"sharh",e_rev:"Ism, baho va sharh (kamida 5 belgi) kerak",
ad_h:"Hamkorlar va reklamalar",ad_badge:"Reklama",cont_h:"Kontaktlar",c_phone:"Telefon",c_addr:"Manzil",c_map:"Xaritada ochish",c_empty:"Kontaktlar hali kiritilmagan.",
err_store:"Saqlashda xatolik: xotira to'lgan yoki ruxsat yo'q.",yes:"Ha",no:"Yo'q",img_fail:"Rasm vaqtincha mavjud emas",
ph_name:"Masalan: Jasur Karimov",ph_brand:"Tanlang (masalan: Chevrolet)",ph_model:"Tanlang (masalan: Cobalt)",ph_year:"Masalan: 2018",ph_plate:"Masalan: 60 | A 123 | BA",ph_problem:"Masalan: motor ishlaganda taqillagan ovoz chiqyapti",ph_note:"Masalan: ertalab soat 10 gacha tayyor bo'lsa yaxshi",ph_time:"Tanlang (masalan: 10:00)",ph_rname:"Masalan: Jasur",ph_rtext:"Masalan: tez va sifatli ishlashdi"},
ru:{n_home:"Главная",n_services:"Услуги",n_process:"Процесс",n_queue:"Очередь",n_reviews:"Отзывы",n_partners:"Партнёры",n_contacts:"Контакты",cta_book:"Записаться онлайн",
hero_h:"Профессиональный подход к вашему автомобилю.",hero_p:"Диагностика, ремонт и техническое обслуживание — надёжные мастера и современный подход.",cta_q:"Записаться в очередь онлайн",cta_view:"Смотреть услуги",
st_open:"Сервис открыт",st_lunch:"Обеденный перерыв",st_closed:"Сервис закрыт",hrs:"Время работы",lunch:"обед",warn:"Сервис сейчас не работает. Выберите ближайшее свободное время.",
svc_h:"Услуги",from:"от",price_note:"Цена зависит от модели автомобиля и сложности проблемы.",more:"Подробнее",close:"Закрыть",
proc_h:"Как проходит работа в мастерской",replay:"Посмотреть процесс заново",
p1n:"Диагностика",p1d:"Компьютерная диагностика, выявление ошибок, технический осмотр, анализ состояния.",p2n:"Моторный сервис",p2d:"Диагностика двигателя, ремонт, обслуживание, масло и фильтры.",p3n:"Ходовая",p3d:"Проверка подвески, ремонт ходовой части, рулевая система, шасси.",p4n:"Автоэлектрика",p4d:"Диагностика электрики, проводка, электронные системы, неисправности датчиков.",
calc_h:"Калькулятор стоимости",brand:"Марка",model:"Модель",year:"Год",service:"Услуга",extras:"Дополнительные услуги",cplx:"Сложность",c1:"Простая",c2:"Средняя",c3:"Сложная",total:"Примерная цена",calc_note:"Итоговая цена определяется после диагностики и осмотра мастером.",to_book:"Перейти к записи",
book_h:"Онлайн-запись",f_name:"Имя",f_phone:"Телефон",f_plate:"Госномер (необязательно)",f_problem:"Описание проблемы",f_date:"Дата",f_time:"Время",f_note:"Комментарий",send:"Записаться",select:"Выберите",
e_name:"Введите имя (минимум 2 символа)",e_phone:"Телефон: +998 XX XXX XX XX",e_req:"Обязательное поле",e_year:"Год от 1980 до 2027",
ok_h:"Заказ принят",ok_p:"Заказ сохранён на этом устройстве. На сервер не отправлялся.",busy:"Это время уже занято, выберите другое.",no_slot:"Нет свободного времени",
queue_h:"Автомобили в очереди",q_live:"Онлайн",q_empty:"Пока очередь пуста.",qs_new:"В очереди",qs_confirmed:"Подтверждён",qs_service:"В сервисе",qs_done:"Завершён",
rev_h:"Отзывы клиентов",rev_name:"Ваше имя",rev_text:"Ваш отзыв",rev_send:"Отправить отзыв",rev_ok:"Отзыв отправлен на модерацию.",rev_empty:"Подтверждённых отзывов пока нет.",avg:"Средняя",cnt:"отзывов",e_rev:"Нужны имя, оценка и отзыв (минимум 5 символов)",
ad_h:"Партнёры и реклама",ad_badge:"Реклама",cont_h:"Контакты",c_phone:"Телефон",c_addr:"Адрес",c_map:"Открыть на карте",c_empty:"Контакты ещё не заполнены.",
err_store:"Ошибка сохранения: память заполнена или нет доступа.",yes:"Да",no:"Нет",img_fail:"Изображение временно недоступно",
ph_name:"Например: Жасур Каримов",ph_brand:"Выберите (например: Chevrolet)",ph_model:"Выберите (например: Cobalt)",ph_year:"Например: 2018",ph_plate:"Например: 60 | A 123 | BA",ph_problem:"Например: при работе двигателя слышен стук",ph_note:"Например: хорошо бы закончить до 10 утра",ph_time:"Выберите (например: 10:00)",ph_rname:"Например: Жасур",ph_rtext:"Например: работали быстро и качественно"}};
})();
