import { GetCountries } from "@/apiServices/countries";
import { Countries } from "./Countries";
import { CountryDetails } from "../../shared/CountryDetails";

export async function CountriesData({
  locale,
  content,
  mode = "home",
  selectedCountryId,
}) {
  const countries = await GetCountries({
    locale,
    homeOnly: mode === "home",
  });

  if (mode === "catalog") {
    return (
      <CountryDetails
        key={selectedCountryId || "default-country"}
        locale={locale}
        content={content}
        countries={countries}
        selectedCountryId={selectedCountryId}
      />
    );
  }

  return <Countries locale={locale} content={content} countries={countries} />;
}
