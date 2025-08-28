"use strict";

const DATA = [
  {
    "first name": "Олексій",
    "last name": "Петров",
    photo: "./img/trainers/trainer-m1.jpg",
    specialization: "Басейн",
    category: "майстер",
    experience: "8 років",
    description:
      "Олексій має багаторічний досвід роботи з плавцями. Він займається якісною підготовкою спортсменів на міжнародних змаганнях. Його методика базується на новітніх технологіях тренувань.",
  },
  {
    "first name": "Марина",
    "last name": "Іванова",
    photo: "./img/trainers/trainer-f1.png",
    specialization: "Тренажерний зал",
    category: "спеціаліст",
    experience: "2 роки",
    description:
      "Марина спеціалізується на роботі з ваговими тренажерами. Вона розробила унікальну програму для набору м'язової маси. Її клієнти завжди задоволені результатами.",
  },
  {
    "first name": "Ігор",
    "last name": "Сидоренко",
    photo: "./img/trainers/trainer-m2.jpg",
    specialization: "Дитячий клуб",
    category: "інструктор",
    experience: "1 рік",
    description:
      "Ігор працює з дітьми різного віку. Він створив ігрові методики для розвитку координації та спритності. Його уроки завжди цікаві та корисні для малюків.",
  },
  {
    "first name": "Тетяна",
    "last name": "Мороз",
    photo: "./img/trainers/trainer-f2.jpg",
    specialization: "Бійцівський клуб",
    category: "майстер",
    experience: "10 років",
    description:
      "Тетяна є експертом в бойових мистецтвах. Вона проводить тренування для професіоналів і новачків. Її підхід до навчання допомагає спортсменам досягати високих результатів.",
  },
  {
    "first name": "Сергій",
    "last name": "Коваленко",
    photo: "./img/trainers/trainer-m3.jpg",
    specialization: "Тренажерний зал",
    category: "інструктор",
    experience: "1 рік",
    description:
      "Сергій фокусується на роботі з фітнесом та кардіотренуваннями. Він вдосконалив свої методики протягом багатьох років. Його учні завжди в формі та енергійні.",
  },
  {
    "first name": "Олена",
    "last name": "Лисенко",
    photo: "./img/trainers/trainer-f3.jpg",
    specialization: "Басейн",
    category: "спеціаліст",
    experience: "4 роки",
    description:
      "Олена спеціалізується на синхронному плаванні. Вона тренує команди різного рівня. Її команди завжди займають призові місця на змаганнях.",
  },
  {
    "first name": "Андрій",
    "last name": "Волков",
    photo: "./img/trainers/trainer-m4.jpg",
    specialization: "Бійцівський клуб",
    category: "інструктор",
    experience: "1 рік",
    description:
      "Андрій має досвід у вивченні різних бойових мистецтв. Він викладає техніку та тактику бою. Його учні здобувають перемоги на міжнародних турнірах.",
  },
  {
    "first name": "Наталія",
    "last name": "Романенко",
    photo: "./img/trainers/trainer-f4.jpg",
    specialization: "Дитячий клуб",
    category: "спеціаліст",
    experience: "3 роки",
    description:
      "Наталія розробила унікальну програму для дітей дошкільного віку. Вона допомагає дітям розвивати фізичні та ментальні навички. Її класи завжди веселі та динамічні.",
  },
  {
    "first name": "Віталій",
    "last name": "Козлов",
    photo: "./img/trainers/trainer-m5.jpg",
    specialization: "Тренажерний зал",
    category: "майстер",
    experience: "10 років",
    description:
      "Віталій спеціалізується на функціональному тренуванні. Він розробив ряд ефективних тренувальних програм. Його клієнти швидко досягають бажаних результатів.",
  },
  {
    "first name": "Юлія",
    "last name": "Кравченко",
    photo: "./img/trainers/trainer-f5.jpg",
    specialization: "Басейн",
    category: "спеціаліст",
    experience: "4 роки",
    description:
      "Юлія є експертом у водних видах спорту. Вона проводить тренування з аквагімнастики та аеробіки. Її учні демонструють вражаючі показники на змаганнях.",
  },
  {
    "first name": "Олег",
    "last name": "Мельник",
    photo: "./img/trainers/trainer-m6.jpg",
    specialization: "Бійцівський клуб",
    category: "майстер",
    experience: "12 років",
    description:
      "Олег є визнаним майстром в бойових мистецтвах. Він тренує чемпіонів різних вагових категорій. Його методики вважаються одними з найефективніших у світі бойових мистецтв.",
  },
  {
    "first name": "Лідія",
    "last name": "Попова",
    photo: "./img/trainers/trainer-f6.jpg",
    specialization: "Дитячий клуб",
    category: "інструктор",
    experience: "1 рік",
    description:
      "Лідія має великий досвід у роботі з дітьми. Вона організовує різноманітні спортивні ігри та заняття. Її класи завжди допомагають дітям розвивати соціальні навички та командний дух.",
  },
  {
    "first name": "Роман",
    "last name": "Семенов",
    photo: "./img/trainers/trainer-m7.jpg",
    specialization: "Тренажерний зал",
    category: "спеціаліст",
    experience: "2 роки",
    description:
      "Роман є експертом у кросфіту та функціональних тренуваннях. Він розробив власні програми для різних вікових груп. Його учні часто отримують нагороди на фітнес-турнірах.",
  },
  {
    "first name": "Анастасія",
    "last name": "Гончарова",
    photo: "./img/trainers/trainer-f7.jpg",
    specialization: "Басейн",
    category: "інструктор",
    experience: "1 рік",
    description:
      "Анастасія фокусується на водних програмах для здоров'я та фітнесу. Вона проводить тренування для осіб з різним рівнем підготовки. Її учні відзначають покращення здоров'я та благополуччя після занять.",
  },
  {
    "first name": "Валентин",
    "last name": "Ткаченко",
    photo: "./img/trainers/trainer-m8.jpg",
    specialization: "Бійцівський клуб",
    category: "спеціаліст",
    experience: "2 роки",
    description:
      "Валентин є експертом в таеквондо та кікбоксингу. Він викладає техніку, тактику та стратегію бою. Його учні часто стають чемпіонами на національних та міжнародних змаганнях.",
  },
  {
    "first name": "Лариса",
    "last name": "Петренко",
    photo: "./img/trainers/trainer-f8.jpg",
    specialization: "Дитячий клуб",
    category: "майстер",
    experience: "7 років",
    description:
      "Лариса розробила комплексну програму для розвитку фізичних та інтелектуальних навичок дітей. Вона проводить заняття в ігровій формі. Її методика допомагає дітям стати активними та розумними.",
  },
  {
    "first name": "Олексій",
    "last name": "Петров",
    photo: "./img/trainers/trainer-m9.jpg",
    specialization: "Басейн",
    category: "майстер",
    experience: "11 років",
    description:
      "Олексій має багаторічний досвід роботи з плавцями. Він займається якісною підготовкою спортсменів на міжнародних змаганнях. Його методика базується на новітніх технологіях тренувань.",
  },
  {
    "first name": "Марина",
    "last name": "Іванова",
    photo: "./img/trainers/trainer-f9.jpg",
    specialization: "Тренажерний зал",
    category: "спеціаліст",
    experience: "2 роки",
    description:
      "Марина спеціалізується на роботі з ваговими тренажерами. Вона розробила унікальну програму для набору м'язової маси. Її клієнти завжди задоволені результатами.",
  },
  {
    "first name": "Ігор",
    "last name": "Сидоренко",
    photo: "./img/trainers/trainer-m10.jpg",
    specialization: "Дитячий клуб",
    category: "інструктор",
    experience: "1 рік",
    description:
      "Ігор працює з дітьми різного віку. Він створив ігрові методики для розвитку координації та спритності. Його уроки завжди цікаві та корисні для малюків.",
  },
  {
    "first name": "Наталія",
    "last name": "Бондаренко",
    photo: "./img/trainers/trainer-f10.jpg",
    specialization: "Бійцівський клуб",
    category: "майстер",
    experience: "8 років",
    description:
      "Наталія є майстром у бойових мистецтвах. Вона вивчала різні техніки та стили, із якими працює зі своїми учнями. Її підхід до навчання відповідає найвищим стандартам.",
  },
  {
    "first name": "Андрій",
    "last name": "Семенов",
    photo: "./img/trainers/trainer-m11.jpg",
    specialization: "Тренажерний зал",
    category: "інструктор",
    experience: "1 рік",
    description:
      "Андрій спеціалізується на функціональному тренуванні. Він розробив власну систему вправ для зміцнення корпусу. Його учні завжди отримують видимі результати.",
  },
  {
    "first name": "Софія",
    "last name": "Мельник",
    photo: "./img/trainers/trainer-f11.jpg",
    specialization: "Басейн",
    category: "спеціаліст",
    experience: "6 років",
    description:
      "Софія працює з аквагімнастикою. Вона вивчила різні техніки та стили плавання. Її заняття допомагають клієнтам розслабитися та покращити фізичну форму.",
  },
  {
    "first name": "Дмитро",
    "last name": "Ковальчук",
    photo: "./img/trainers/trainer-m12.png",
    specialization: "Дитячий клуб",
    category: "майстер",
    experience: "10 років",
    description:
      "Дмитро спеціалізується на розвитку дитячого спорту. Він розробив унікальну програму для малюків. Його методики забезпечують гармонійний розвиток дітей.",
  },
  {
    "first name": "Олена",
    "last name": "Ткаченко",
    photo: "./img/trainers/trainer-f12.jpg",
    specialization: "Бійцівський клуб",
    category: "спеціаліст",
    experience: "5 років",
    description:
      "Олена є відомим тренером у жіночому бойовому клубі. Вона вивчила різні техніки самооборони. Її підхід дозволяє її ученицям відчувати себе впевнено в будь-яких ситуаціях.",
  },
];

const directionMap = {
  gym: "Тренажерний зал",
  "fight club": "Бійцівський клуб",
  "kids club": "Дитячий клуб",
  "swimming pool": "Басейн",
  all: "all",
};

const categoryMap = {
  master: "майстер",
  specialist: "спеціаліст",
  instructor: "інструктор",
  all: "all",
};

//Возвращаю новый массив с новым добавленным id, для удобства работы.
const dataTrainers = DATA.map((elem, index) => {
  return { ...elem, id: index };
});

let currentTrainers = [...dataTrainers];

// Обращение к элементам
const sectionSorting = document.querySelector(".sorting");
const sidebar = document.querySelector(".sidebar");
const trainersCardContainer = document.querySelector(
  ".trainers-cards__container"
);
const trainerCardTemplate = document.querySelector("#trainer-card");
const trainersCards = document.querySelector(".trainers-cards__container");
const filterForm = document.querySelector(".sidebar__filters");

// Функция рендера карточек
function renderCards(data) {
  //Очищаю перед каждый ренедром карточки, чтобы коректно работало с сортировкой.
  trainersCardContainer.replaceChildren();

  data.forEach((cardTrainer) => {
    const card = trainerCardTemplate.content.cloneNode(true);
    const liTrainer = card.querySelector(".trainer");
    liTrainer.dataset.id = cardTrainer.id;

    const trainerName = card.querySelector(".trainer__name");
    const trainerImage = card.querySelector(".trainer__img");
    trainerName.textContent = `${cardTrainer["first name"]} ${cardTrainer["last name"]}`;
    trainerImage.src = cardTrainer.photo;

    trainersCardContainer.append(liTrainer);
  });
}

// Реальзуем открытие модального окна---------------------------
function openModal(elem) {
  const modalCardTemplate = document.querySelector("#modal-template");
  // Использование делегирования для карточек
  if (elem.target.classList.contains("trainer__show-more")) {
    const trainerElement = elem.target.closest(".trainer");
    const trainerId = parseInt(trainerElement.dataset.id);

    const currentCardData = currentTrainers.find(
      (item) => item.id === trainerId
    );

    // Получает элементы с описанием для модального окна.
    const modalCard = modalCardTemplate.content.cloneNode(true);
    const modalImg = modalCard.querySelector(".modal__img");
    const modalName = modalCard.querySelector(".modal__name");
    const modalCategory = modalCard.querySelector(".modal__point--category");
    const modalExperience = modalCard.querySelector(
      ".modal__point--experience"
    );
    const modalSpecialization = modalCard.querySelector(
      ".modal__point--specialization"
    );
    const modalText = modalCard.querySelector(".modal__text");

    // Присваиваем нужнные нам данные для тегов.
    modalImg.src = currentCardData.photo;
    modalName.textContent = `${currentCardData["first name"]} ${currentCardData["last name"]}`;
    modalCategory.textContent = currentCardData.category;
    modalExperience.textContent = currentCardData.experience;
    modalSpecialization.textContent = currentCardData.specialization;
    modalText.textContent = currentCardData.description;

    document.body.append(modalCard);

    // Реальзую закрытия модального окна------------------------------------------------
    const buttonCloseModal = document.querySelector(".modal__close");
    buttonCloseModal.addEventListener(
      "click",
      () => {
        const modal = document.querySelector(".modal");
        modal.remove();
        document.body.style.overflow = "";
      },
      { once: true }
    );

    //Отключаем скролл
    document.body.style.overflow = "hidden";
  }
}

// Реализую фильтрацию -----------------------------------------
function filterTrainers(direction, category) {
  currentTrainers = dataTrainers.filter((item) => {
    const directionMatch =
      direction === "all" || item.specialization === directionMap[direction];
    const categoryMatch =
      category === "all" || item.category === categoryMap[category];
    return directionMatch && categoryMatch;
  });

  return currentTrainers;
}

// Реализую сортировку -----------------------------------------
function sorting(elem) {
  const sortingButtons = Array.from(document.querySelectorAll(".sorting__btn"));
  const actionsSort = ["default", "name", "experiance"];

  const sortedByName = [...currentTrainers].sort((a, b) =>
    a["last name"].localeCompare(b["last name"], "ua", {
      sensitivity: "base",
    })
  );
  const sortedByExperiance = [...currentTrainers].sort(
    (a, b) => parseInt(b.experience) - parseInt(a.experience)
  );

  const button = elem.target.closest(".sorting__btn");
  if (!button) return;

  // Меняю стили для кнопк сортировки при активации
  sortingButtons.forEach((button) => {
    button.classList.remove("sorting__btn--active");
  });

  if (elem.target.classList.contains("sorting__btn")) {
    elem.target.classList.add("sorting__btn--active");
  }

  const index = sortingButtons.indexOf(button);
  if (actionsSort[index] === "name") {
    renderCards(sortedByName);
  } else if (actionsSort[index] === "experiance") {
    renderCards(sortedByExperiance);
  } else {
    renderCards(currentTrainers);
  }
}

// Добавление addEventListener
trainersCards.addEventListener("click", openModal);
sectionSorting.addEventListener("click", sorting);
filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(filterForm);

  const direction = formData.get("direction");
  const category = formData.get("category");
  filterTrainers(direction, category);

  const activeSortBtn = document.querySelector(".sorting__btn--active");
  if (activeSortBtn) {
    sorting({ target: activeSortBtn });
  } else {
    renderCards(currentTrainers);
  }
});

// После загрузки странички, отрисвоываем фильтрацию, карточки в порядке как в переменной DATA ---------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  // Отрисовываем карточки с фото и именем тренера.
  renderCards(dataTrainers);

  // Убираем атрибут "hidden" чтобы была видны кнопки и сайдбар фильтрации.
  sidebar.removeAttribute("hidden");
  sectionSorting.removeAttribute("hidden");
});
