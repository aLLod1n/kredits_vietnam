"use client";
import Image from "next/image";

const microloans = [
  {
    name: "Займер",
    link: "https://example.com/zaymer",
    logoUrl: "/assets/Free.png",
    rate: "от 0,1%",
    terms: "до 365 дн.",
    amount: "10 000 – 300 000 ₸",
  },
  {
    name: "Creditplus",
    link: "https://example.com/creditplus",
    logoUrl: "/assets/Free.png",
    rate: "от 0,01%",
    terms: "5 – 30 дн.",
    amount: "20 000 – 300 000 ₸",
  },
  {
    name: "DM микрокредит",
    link: "https://example.com/dm-microcredit",
    logoUrl: "/assets/Free.png",
    rate: "от 0,1%",
    terms: "30 – 90 дн.",
    amount: "10 000 – 300 000 ₸",
  },
  {
    name: "Займер",
    link: "https://example.com/zaymer",
    logoUrl: "/assets/Free.png",
    rate: "от 0,1%",
    terms: "до 365 дн.",
    amount: "10 000 – 300 000 ₸",
  },
  {
    name: "Creditplus",
    link: "https://example.com/creditplus",
    logoUrl: "/assets/Free.png",
    rate: "от 0,01%",
    terms: "5 – 30 дн.",
    amount: "20 000 – 300 000 ₸",
  },
  {
    name: "DM микрокредит",
    link: "https://example.com/dm-microcredit",
    logoUrl: "/assets/Free.png",
    rate: "от 0,1%",
    terms: "30 – 90 дн.",
    amount: "10 000 – 300 000 ₸",
  },
  {
    name: "Займер",
    link: "https://example.com/zaymer",
    logoUrl: "/assets/Free.png",
    rate: "от 0,1%",
    terms: "до 365 дн.",
    amount: "10 000 – 300 000 ₸",
  },
  {
    name: "Creditplus",
    link: "https://example.com/creditplus",
    logoUrl: "/assets/Free.png",
    rate: "от 0,01%",
    terms: "5 – 30 дн.",
    amount: "20 000 – 300 000 ₸",
  },
  {
    name: "DM микрокредит",
    link: "https://example.com/dm-microcredit",
    logoUrl: "/assets/Free.png",
    rate: "от 0,1%",
    terms: "30 – 90 дн.",
    amount: "10 000 – 300 000 ₸",
  },
];

const MicroloansTable = () => {
  return (
    <section className="max-w-screen-xl mx-auto mt-12 mb-16 px-4">
      <div className="bg-white shadow-lg rounded-xl p-8">
        <h2 className="text-3xl font-bold mb-8 text-gray-800">
          Где получить микрозаймы онлайн - ТОП 10 МФО в Казахстане в 2024 году
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left table-auto border-collapse">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-gray-700 font-semibold text-sm border-b">
                  МФО
                </th>
                <th className="px-6 py-4 text-gray-700 font-semibold text-sm border-b">
                  Эффективная ставка
                </th>
                <th className="px-6 py-4 text-gray-700 font-semibold text-sm border-b">
                  Срок
                </th>
                <th className="px-6 py-4 text-gray-700 font-semibold text-sm border-b">
                  Сумма
                </th>
              </tr>
            </thead>
            <tbody>
              {microloans.map((loan, index) => (
                <tr
                  key={index}
                  className={`border-b ${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-gray-100 transition-all`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <Image
                        src={loan.logoUrl}
                        alt={`${loan.name} logo`}
                        className="w-10 h-10 rounded-full object-cover"
                        loading="lazy"
                      />
                      <a
                        href={loan.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline font-medium"
                        aria-label={loan.name}
                      >
                        {loan.name}
                      </a>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{loan.rate}</td>
                  <td className="px-6 py-4 text-gray-600">{loan.terms}</td>
                  <td className="px-6 py-4 text-gray-600">{loan.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default MicroloansTable;
