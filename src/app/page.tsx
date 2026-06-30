import Image from "next/image";

const services = [
  {
    title: "Заборы и ворота",
    text: "Секционные, профильные и комбинированные решения с аккуратной геометрией, калитками и автоматикой.",
  },
  {
    title: "Навесы и козырьки",
    text: "Каркасы под поликарбонат, профлист, стекло и мягкую кровлю для частных домов и коммерческих входных групп.",
  },
  {
    title: "Лестницы и ограждения",
    text: "Маршевые и уличные конструкции, перила, площадки, поручни и усиление существующих металлоконструкций.",
  },
  {
    title: "Дровники и хоззоны",
    text: "Практичные решения для участка: дровники, навесы под технику, мангальные зоны и хозяйственные блоки.",
  },
];

const advantages = [
  "Сварщик с 17-летним опытом на сложных узлах",
  "Электрика и монтаж в одной бригаде",
  "Выезд, замер и консультация по конструкции",
  "Сроки, смета и этапы работ до старта",
];

const steps = [
  "Обсуждаем задачу и присылаем ориентир по бюджету",
  "Выезжаем на замер по Санкт-Петербургу и Ленобласти",
  "Готовим решение: материал, узлы, покрытие, монтаж",
  "Изготавливаем, доставляем и ставим под ключ",
];

const cases = [
  {
    name: "Частный участок",
    result: "Забор, откатные ворота и калитка в одном стиле",
  },
  {
    name: "Дом с террасой",
    result: "Навес на металлокаркасе с усилением под снеговую нагрузку",
  },
  {
    name: "Входная группа",
    result: "Лестница, перила и козырек с монтажом за 2 дня",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f3ee] text-[#17191b]">
      <section className="relative isolate min-h-[92vh] overflow-hidden bg-[#151719] text-white">
        <Image
          src="/metal-hero.png"
          alt="Изготовление и монтаж металлоконструкций: сварка, заборы, навесы и лестницы"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 -z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(14,15,16,0.92)_0%,rgba(14,15,16,0.78)_34%,rgba(14,15,16,0.38)_68%,rgba(14,15,16,0.2)_100%)]" />

        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Металл Старт">
            <span className="grid size-10 place-items-center rounded border border-white/25 bg-white/10 text-sm font-black">
              МС
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-bold uppercase tracking-[0.18em]">
                Металл Старт
              </span>
              <span className="block text-xs text-white/68">СПб и Ленобласть</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-white/78 md:flex">
            <a href="#services" className="transition hover:text-white">
              Услуги
            </a>
            <a href="#process" className="transition hover:text-white">
              Как работаем
            </a>
            <a href="#request" className="transition hover:text-white">
              Заявка
            </a>
          </nav>
          <a
            href="tel:+78120000000"
            className="rounded border border-white/25 bg-white px-4 py-2 text-sm font-bold text-[#151719] transition hover:bg-[#f1c15f]"
          >
            <span className="sm:hidden">Позвонить</span>
            <span className="hidden sm:inline">+7 812 000-00-00</span>
          </a>
        </header>

        <div id="top" className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:pb-24 lg:pt-24">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex rounded border border-[#f1c15f]/45 bg-[#f1c15f]/12 px-3 py-2 text-sm font-semibold text-[#f6d691]">
              Металлоконструкции под ключ для домов, участков и бизнеса
            </p>
            <h1 className="text-4xl font-black leading-[1.04] tracking-normal sm:text-6xl lg:text-7xl">
              Изготовим и смонтируем забор, навес, лестницу или хоззону без затяжек
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
              Консультация по конструкции, быстрый расчет, собственные мастера:
              сварщик с 17-летним опытом, электрик и монтажники. Работаем по
              Санкт-Петербургу и Ленинградской области.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#request"
                className="inline-flex min-h-12 items-center justify-center rounded bg-[#f1c15f] px-6 py-3 text-base font-black text-[#151719] transition hover:bg-white"
              >
                Рассчитать проект
              </a>
              <a
                href="https://wa.me/78120000000"
                className="inline-flex min-h-12 items-center justify-center rounded border border-white/25 bg-white/10 px-6 py-3 text-base font-bold text-white transition hover:bg-white hover:text-[#151719]"
              >
                Написать в WhatsApp
              </a>
            </div>
          </div>

          <aside className="self-end border border-white/16 bg-[#151719]/78 p-5 shadow-2xl backdrop-blur-sm sm:p-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-3xl font-black text-[#f1c15f]">17 лет</p>
                <p className="mt-1 text-sm text-white/68">сварочного опыта</p>
              </div>
              <div>
                <p className="text-3xl font-black text-[#f1c15f]">2-3 дня</p>
                <p className="mt-1 text-sm text-white/68">на старт типового заказа</p>
              </div>
              <div>
                <p className="text-3xl font-black text-[#f1c15f]">под ключ</p>
                <p className="mt-1 text-sm text-white/68">замер, металл, монтаж</p>
              </div>
              <div>
                <p className="text-3xl font-black text-[#f1c15f]">СПб + ЛО</p>
                <p className="mt-1 text-sm text-white/68">выезд и доставка</p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#b2482f]">
              Что делаем
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
              Конструкции, которые выдерживают погоду, эксплуатацию и внимание к деталям
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <article key={service.title} className="border border-[#d9d0c4] bg-white p-6">
                <h3 className="text-xl font-black">{service.title}</h3>
                <p className="mt-3 leading-7 text-[#56514b]">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#b2482f]">
              Почему нам доверяют
            </p>
            <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
              Не просто сварка, а понятный проект с ответственностью за результат
            </h2>
          </div>
          <div className="grid gap-3">
            {advantages.map((item, index) => (
              <div key={item} className="flex gap-4 border border-[#e4ddd4] p-5">
                <span className="grid size-9 shrink-0 place-items-center bg-[#17191b] text-sm font-black text-[#f1c15f]">
                  {index + 1}
                </span>
                <p className="self-center text-lg font-bold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-[#b2482f]">
              Процесс
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
              Быстрый запуск без хаоса на объекте
            </h2>
          </div>
          <p className="max-w-md leading-7 text-[#56514b]">
            Для Яндекс Директа важен короткий путь от клика до заявки: сразу
            показываем услуги, опыт, географию и простой способ связаться.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step} className="border-t-4 border-[#b2482f] bg-[#ebe5dc] p-6">
              <p className="text-sm font-black uppercase tracking-[0.18em] text-[#70675c]">
                Шаг {index + 1}
              </p>
              <p className="mt-5 text-xl font-black leading-7">{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#17191b] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.2em] text-[#f1c15f]">
                Примеры задач
              </p>
              <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
                Под задачи участка, а не по шаблону
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {cases.map((item) => (
                <article key={item.name} className="border border-white/14 bg-white/7 p-6">
                  <h3 className="text-xl font-black text-[#f1c15f]">{item.name}</h3>
                  <p className="mt-4 leading-7 text-white/72">{item.result}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="request" className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:py-24">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.2em] text-[#b2482f]">
            Заявка
          </p>
          <h2 className="mt-4 text-3xl font-black leading-tight sm:text-5xl">
            Опишите, что нужно изготовить, и получите консультацию по решению
          </h2>
          <p className="mt-5 leading-7 text-[#56514b]">
            Укажите примерные размеры, район, фото объекта или задачу словами.
            Ответим, какие материалы выбрать, где можно сэкономить без потери
            надежности и как быстрее выйти на монтаж.
          </p>
          <div className="mt-8 grid gap-3 text-lg font-bold">
            <a href="tel:+78120000000" className="transition hover:text-[#b2482f]">
              +7 812 000-00-00
            </a>
            <a href="mailto:hello@metall-start.ru" className="transition hover:text-[#b2482f]">
              hello@metall-start.ru
            </a>
            <p className="text-[#56514b]">Санкт-Петербург и Ленинградская область</p>
          </div>
        </div>

        <form
          action="mailto:hello@metall-start.ru"
          method="post"
          encType="text/plain"
          className="border border-[#d9d0c4] bg-white p-5 shadow-xl sm:p-8"
        >
          <div className="grid gap-5">
            <label className="grid gap-2">
              <span className="text-sm font-black uppercase tracking-[0.16em] text-[#70675c]">
                Имя
              </span>
              <input
                name="name"
                type="text"
                placeholder="Как к вам обращаться"
                className="min-h-12 border border-[#d9d0c4] px-4 outline-none transition focus:border-[#b2482f]"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-black uppercase tracking-[0.16em] text-[#70675c]">
                Телефон
              </span>
              <input
                name="phone"
                type="tel"
                placeholder="+7"
                className="min-h-12 border border-[#d9d0c4] px-4 outline-none transition focus:border-[#b2482f]"
              />
            </label>
            <label className="grid gap-2">
              <span className="text-sm font-black uppercase tracking-[0.16em] text-[#70675c]">
                Задача
              </span>
              <textarea
                name="task"
                rows={5}
                placeholder="Например: нужен навес 6x4 м в Выборгском районе"
                className="resize-none border border-[#d9d0c4] px-4 py-3 outline-none transition focus:border-[#b2482f]"
              />
            </label>
            <button
              type="submit"
              className="min-h-12 bg-[#17191b] px-6 py-3 text-base font-black text-white transition hover:bg-[#b2482f]"
            >
              Отправить на расчет
            </button>
          </div>
          <p className="mt-4 text-sm leading-6 text-[#70675c]">
            После подключения CRM или формы заявка будет уходить напрямую
            менеджеру. Сейчас форма открывает письмо на рабочую почту.
          </p>
        </form>
      </section>
    </main>
  );
}
