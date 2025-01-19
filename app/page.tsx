import Parser from "rss-parser";
import Lending from "@/components/lending/Lending";
import microCompanies from "../data/microCompanies.json"; // Assuming this is the correct path for the JSON file

type Rates = { [key: string]: number };
type UniqueLogos = { id: string; src: string }[];

export default async function HomePage() {
  const parser = new Parser();
  let rates: Rates = {};
  let error: string | null = null;

  try {
    // Fetch and parse the RSS feed
    const feed = await parser.parseURL(
      "https://nationalbank.kz/rss/rates_all.xml"
    );

    // Map the feed items to currency rates
    rates = feed.items.reduce((acc: Rates, item) => {
      const currencyCode = item.title ? item.title.split(" ")[0] : "Unknown";
      const rate = item.content ? parseFloat(item.content) : 0; // Fallback to 0 if invalid
      acc[currencyCode] = rate;
      return acc;
    }, {});
  } catch (err) {
    console.error("Failed to fetch rates:", err);
    error = "Failed to fetch rates.";
  }

  // Process unique logos from the microCompanies data
  const uniqueLogos: UniqueLogos = Array.from(
    new Map(
      microCompanies.map((bank) => [
        bank.name,
        { id: bank.name, src: bank.icon },
      ])
    ).values()
  );

  console.log(uniqueLogos, "uniqueLogos");

  const currencies = ["EUR", "USD", "GBP", "CNY", "JPY", "CHF", "RUB", "GEL"];

  return (
    <Lending
      rates={rates}
      currencies={currencies}
      error={error}
      uniqueLogos={uniqueLogos} // Passing logos as a prop to Lending
    />
  );
}
