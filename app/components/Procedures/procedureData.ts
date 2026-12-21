import faceContourImage from "../../assets/images/procedures/face-contour.png";
import laserResurfacingImage from "../../assets/images/procedures/laser-resurfacing.png";
import biorevitalizationImage from "../../assets/images/procedures/biorevitalization.png";
import botoxImage from "../../assets/images/procedures/botox.png";
import plasmoliftingImage from "../../assets/images/procedures/plasmolifting.png";
import threadLiftingImage from "../../assets/images/procedures/thread-lifting.png";
import pressotherapyImage from "../../assets/images/procedures/apparatus/pressotherapy.png";
import myostimulationImage from "../../assets/images/procedures/apparatus/myostimulation.png";
import microwaveTherapyImage from "../../assets/images/procedures/apparatus/microwave-therapy.png";
import vacuumMassageImage from "../../assets/images/procedures/apparatus/vacuum-massage.png";
import ultrasonicCavitationImage from "../../assets/images/procedures/apparatus/ultrasonic-cavitation.png";
import turboMassageImage from "../../assets/images/procedures/apparatus/turbo-massage.png";

import faceContourDetail from "../../assets/images/procedures/detail-face-contour.png";
import laserResurfacingDetail from "../../assets/images/procedures/detail-laser-resurfacing.png";
import biorevitalizationDetail from "../../assets/images/procedures/detail-biorevitalization.png";
import botoxDetail from "../../assets/images/procedures/detail-botox.png";
import plasmoliftingDetail from "../../assets/images/procedures/detail-plasmolifting.png";
import threadLiftingDetail from "../../assets/images/procedures/detail-thread-lifting.png";
import pressotherapyDetail from "../../assets/images/procedures/apparatus/detail-pressotherapy.png";
import myostimulationDetail from "../../assets/images/procedures/apparatus/detail-myostimulation.png";
import microwaveTherapyDetail from "../../assets/images/procedures/apparatus/detail-microwave-therapy.png";
import vacuumMassageDetail from "../../assets/images/procedures/apparatus/detail-vacuum-massage.png";
import ultrasonicCavitationDetail from "../../assets/images/procedures/apparatus/detail-ultrasonic-cavitation.png";
import turboMassageDetail from "../../assets/images/procedures/apparatus/detail-turbo-massage.png";

export interface Procedure {
  id: string;
  title: string;
  image: string;
  detailImage: string;
  description: string;
  effect: string;
  indications?: string;
  uniqueness: string;
}

export const cosmetologyTreatments: Procedure[] = [
  {
    id: "face-contour",
    title: "Контурная пластика лица",
    image: faceContourImage,
    detailImage: faceContourDetail,
    description:
      "Это волшебная палочка, позволяющая за несколько минут придать лицу свежесть и объем там, где это необходимо. Суть заключается во введении в проблемные зоны специальных гелеобразных наполнителей – филлеров – на основе гиалуроновой кислоты или других материалов",
    effect: "Коррекция носогубных складок, моделирование черт лица, омоложение",
    uniqueness: "Естественный результат с использованием сертифицированных препаратов",
  },
  {
    id: "laser-resurfacing",
    title: "Лазерная шлифовка",
    image: laserResurfacingImage,
    detailImage: laserResurfacingDetail,
    description:
      "Мощная процедура обновления кожи с помощью лазера, которая позволяет стереть на лице следы, прыщи, пигментацию, мелкие рубцы и даже уменьшить морщины.",
    effect: "Устранение морщин, рубцов, пигментации, улучшение текстуры кожи",
    uniqueness:
      "Современные лазеры снижают максимальный эффект при минимальной травматичности, стимулируя обновление клеток.",
  },
  {
    id: "biorevitalization",
    title: "Биоревитализация",
    image: biorevitalizationImage,
    detailImage: biorevitalizationDetail,
    description:
      "Дословно означает «биологическое мероприятие» кожи. Это инъекционная методика глубокого увлажнения и омоложения с помощью гиалуроновой кислоты. В отличие от контурной пластики, здесь используются не плотные гели-филлеры, а специальные препараты-гидратанты, содержащие неглубоко связанные молекулы гиалуроновой кислоты, витамины, аминокислоты – своего рода «коктейль молодости»",
    effect: "Устранение мимических морщин, расслабление мышц",
    uniqueness: "Минимальные дозы для естественного эффекта",
  },
  {
    id: "botox",
    title: "Ботокс",
    image: botoxImage,
    detailImage: botoxDetail,
    description:
      "Знаменитая процедура мимических морщин с помощью инъекций ботулотоксина типа А. Уколы красоты, как их называют, позволяют быстро и эффективно разгладить лоб, убрать «гусиные лапки» вокруг глаз и хмурые вертикальные линии между бровями.",
    effect: "Устранение мимических морщин, расслабление мышц",
    uniqueness: "Минимальные дозы для естественного эффекта",
  },
  {
    id: "plasmolifting",
    title: "Плазмолифтинг",
    image: plasmoliftingImage,
    detailImage: plasmoliftingDetail,
    description:
      "Метод омоложения и лечения кожи с помощью собственной зоны крови, обогащенной тромбоцитами (Platelet-Rich Plasma, PRP). Его еще называют «вампирским лифтингом»  На самом деле все не так жутко: вы просто берете небольшое количество крови из вены, обрабатываете в центрифуге привычную золотистую плазму, богатую факторами роста, а затем покрываете иглами, вводите эту плазму в проблемные зоны кожи",
    effect:
      "Дает комплексное улучшение качества кожи. Через 2-3 недели после процедуры заметно меняется тон лица, уменьшаются мелкие морщинки, поры сужаются",
    uniqueness:
      "Сочетает в себе натуральность и эффективность. По сути, вы лечите себя сами",
  },
  {
    id: "thread-lifting",
    title: "Нитевой лифтинг",
    image: threadLiftingImage,
    detailImage: threadLiftingDetail,
    description:
      "Инновационная технология подтяжки лица и тела с помощью специальных косметологических нитей.",
    effect: "Подтяжка кожи, моделирование контуров лица, устранение дряблости и морщин",
    uniqueness:
      "Новейшие биосовместимые нити, стимулирующие выработку коллагена, дающие эффект не только мгновенного лифтинга, но и нарастающего омоложения",
  },
];

export const apparatusTreatments: Procedure[] = [
  {
    id: "pressotherapy",
    title: "Прессотерапия",
    image: pressotherapyImage,
    detailImage: pressotherapyDetail,
    description:
      "Современный метод лимфодренажного массажа, который буквально выжимает лишнюю жидкость и токсины из организма, избавляя от отеков и тяжести в теле",
    effect: "Лимфодренаж, снятие отеков, улучшение тонуса кожи",
    indications: "Отеки, целлюлит, восстановление после нагрузок",
    uniqueness: "Индивидуальная настройка интенсивности, современные аппараты",
  },
  {
    id: "myostimulation",
    title: "Миостимуляция тела",
    image: myostimulationImage,
    detailImage: myostimulationDetail,
    description:
      "Это тренажерный зал, куда не нужно идти :) Процедура представляет собой «пассивный фитнес» : к вашему телу через электроды подаются импульсы тока, заставляющие мышцы сжиматься так, как будто вы выполняете упражнение",
    effect: "Укрепление мышц, сжигание жира, улучшение тонуса кожи, устранение отечности",
    indications:
      "Слабый мышечный тонус, дряблая кожа, локальные жировые отложения, реабилитация после травм",
    uniqueness: "Один сеанс заменяет три полноценные тренировки без нагрузки на суставы",
  },
  {
    id: "microwave-therapy",
    title: "Микровейв-терапия",
    image: microwaveTherapyImage,
    detailImage: microwaveTherapyDetail,
    description:
      "Новейшая технология в эстетической медицине, позволяющая расправиться с жиром и целлюлитом прицельно и быстро . В результате этого используется микроволн поворота частоты (2,45 ГГц)",
    effect:
      "Сжигание жира, разглаживание кожи, устранение целлюлита и улучшение микроциркуляции",
    indications: "Локальные жировые отложения, целлюлит, снижение тонуса кожи",
    uniqueness:
      "Разрушает жировые клетки глубоких слоев тканей, сохраняя при этом комфорт и естественность кожи",
  },
  {
    id: "vacuum-massage",
    title: "Вакуумный массаж",
    image: vacuumMassageImage,
    detailImage: vacuumMassageDetail,
    description:
      "Эффективная процедура для борьбы с целлюлитом.  Суть метода - создание вакуума на поверхности кожи с помощью специальной насадки.",
    effect: "Расслабление мышц, улучшение кровотока, коррекция контуров",
    indications: "Целлюлит, жировые отложения, восстановление после тренировок",
    uniqueness: "Глубокое воздействие и бережное отношение к коже",
  },
  {
    id: "ultrasonic-cavitation",
    title: "Ультразвуковая кавитация",
    image: ultrasonicCavitationImage,
    detailImage: ultrasonicCavitationDetail,
    description: "Простая процедура, которую часто называют «безоперационной липосакцией»",
    effect: "После кавитации объемы тела уменьшаются там, где проводилась обработка",
    indications: "Локальные жировые отложения, целлюлит плотных форм (фиброзный)",
    uniqueness:
      "Ультразвуковая кавитация дает точечно жир там, где это необходимо, без операции, проколов и боли",
  },
  {
    id: "turbo-massage",
    title: "Турбомассаж",
    image: turboMassageImage,
    detailImage: turboMassageDetail,
    description: "После сеанса ощущается приятная расслабленность в мышцах и бодрость",
    effect: "После сеанса ощущается приятная расслабленность в мышцах и бодрость",
    indications: "Целлюлит (особенно 1–3 стадии), снижение тонуса кожи и мышц",
    uniqueness:
      "Турбомассаж сочетает в себе свойства классического массажа и высокотехнологичной стимуляции",
  },
];
