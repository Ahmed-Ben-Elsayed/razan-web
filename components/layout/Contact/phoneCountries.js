import { getCountries, getCountryCallingCode } from "libphonenumber-js";

export function getPhoneCountries(locale) {
  const regionNames = new Intl.DisplayNames([locale], { type: "region" });

  return getCountries()
    .map((country) => ({
      country,
      name: regionNames.of(country) || country,
      callingCode: getCountryCallingCode(country),
    }))
    .sort((first, second) => first.name.localeCompare(second.name, locale));
}
